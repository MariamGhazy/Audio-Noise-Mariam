import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D Naive Bayes Simulator – React (r3f)
 * - Mirrors the original HTML app with:
 *   Controls: distribution type (gaussian/multinomial), alpha, data distribution (gaussian/mixed/separated)
 *   Actions: New Points, Test Point, Show/Hide Probabilities
 *   Scene: point cloud (two classes), test point sphere, probability bubbles
 *   Metrics: training error, final prediction, confidence, per-class probabilities
 */

// =========================
// Types
// =========================

type Pt = { x: number; y: number; z: number; label: 0 | 1 };
type DistType = "gaussian" | "multinomial";
type DataDist = "gaussian" | "mixed" | "separated";

type GaussianParams = {
  mean: number;
  variance: number;
};

type GaussianModel = {
  priors: { 0: number; 1: number };
  parameters: { 0: Record<"x" | "y" | "z", GaussianParams>; 1: Record<"x" | "y" | "z", GaussianParams> };
};

type MultinomialFeature = {
  bins: number; // number of bins
  counts: number[]; // length=bins
};

type MultinomialModel = {
  priors: { 0: number; 1: number };
  // per class, per feature (x,y,z) -> counts over bins
  features: { 0: Record<"x" | "y" | "z", MultinomialFeature>; 1: Record<"x" | "y" | "z", MultinomialFeature> };
  // shared binning meta (min/max for mapping values)
  meta: { min: number; max: number; bins: number };
};

type NBModel = { kind: "gaussian"; model: GaussianModel } | { kind: "multinomial"; model: MultinomialModel } | null;

// =========================
// Scene bits
// =========================
function GridAndAxes() {
  return (
    <group>
      {/* @ts-ignore primitive helper */}
      <primitive object={new THREE.GridHelper(10, 10, 0x888888, 0x444444)} />
      {/* @ts-ignore primitive helper */}
      <primitive object={new THREE.AxesHelper(5)} />
    </group>
  );
}

function PointsCloud({ points }: { points: Pt[] }) {
  return (
    <group>
      {points.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color={p.label === 0 ? 0xff4444 : 0x4444ff} />
        </mesh>
      ))}
    </group>
  );
}

function ProbabilityBubbles({
  center,
  probs,
}: {
  center: [number, number, number] | null;
  probs: { c0: number; c1: number } | null;
}) {
  if (!center || !probs) return null;
  const [x, y, z] = center;
  const r0 = 0.5 + 2 * probs.c0;
  const r1 = 0.5 + 2 * probs.c1;
  return (
    <group>
      <mesh position={[x, y, z]}>
        <sphereGeometry args={[r0, 16, 16]} />
        <meshBasicMaterial color={0xff4444} transparent opacity={0.2} wireframe />
      </mesh>
      <mesh position={[x, y, z]}>
        <sphereGeometry args={[r1, 16, 16]} />
        <meshBasicMaterial color={0x4444ff} transparent opacity={0.2} wireframe />
      </mesh>
    </group>
  );
}

// =========================
// Data generation
// =========================
function generatePoints(kind: DataDist, count = 40): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    let x = 0,
      y = 0,
      z = 0,
      label: 0 | 1 = 0;

    if (kind === "mixed") {
      if (Math.random() > 0.5) {
        x = (Math.random() - 0.5) * 4 + 2;
        y = (Math.random() - 0.5) * 4 + 2;
        z = (Math.random() - 0.5) * 4 + 2;
        label = 1;
      } else {
        x = (Math.random() - 0.5) * 6 - 2;
        y = (Math.random() - 0.5) * 6 - 2;
        z = (Math.random() - 0.5) * 6 - 2;
        label = 0;
      }
    } else if (kind === "separated") {
      if (Math.random() > 0.5) {
        x = (Math.random() - 0.5) * 3 + 3;
        y = (Math.random() - 0.5) * 3 + 3;
        z = (Math.random() - 0.5) * 3 + 3;
        label = 1;
      } else {
        x = (Math.random() - 0.5) * 3 - 3;
        y = (Math.random() - 0.5) * 3 - 3;
        z = (Math.random() - 0.5) * 3 - 3;
        label = 0;
      }
    } else {
      // gaussian clusters
      if (Math.random() > 0.5) {
        x = (Math.random() - 0.5) * 4 + 2;
        y = (Math.random() - 0.5) * 4 + 2;
        z = (Math.random() - 0.5) * 4 + 2;
        label = 1;
      } else {
        x = (Math.random() - 0.5) * 4 - 2;
        y = (Math.random() - 0.5) * 4 - 2;
        z = (Math.random() - 0.5) * 4 - 2;
        label = 0;
      }
    }

    pts.push({ x, y, z, label });
  }
  return pts;
}

// =========================
// Statistics helpers
// =========================
function meanOf(arr: number[]) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function varianceOf(arr: number[]) {
  if (arr.length === 0) return 0;
  const m = meanOf(arr);
  return arr.reduce((a, b) => a + (b - m) * (b - m), 0) / arr.length;
}

function gaussianPDF(x: number, mean: number, variance: number) {
  const eps = 1e-6;
  const v = Math.max(variance, eps);
  const std = Math.sqrt(v);
  const coeff = 1 / (std * Math.sqrt(2 * Math.PI));
  const expTerm = Math.exp(-0.5 * ((x - mean) / std) ** 2);
  return coeff * expTerm;
}

// Discretization helpers for multinomial
function binFor(value: number, min: number, max: number, bins: number) {
  const clamped = Math.max(min, Math.min(max, value));
  const t = (clamped - min) / Math.max(1e-9, max - min);
  let idx = Math.floor(t * bins);
  if (idx >= bins) idx = bins - 1;
  if (idx < 0) idx = 0;
  return idx;
}

// =========================
// Model training
// =========================
function trainGaussian(points: Pt[]): GaussianModel {
  const class0 = points.filter((p) => p.label === 0);
  const class1 = points.filter((p) => p.label === 1);
  const prior0 = class0.length / points.length;
  const prior1 = class1.length / points.length;

  const feat = ["x", "y", "z"] as const;
  const params0: any = {};
  const params1: any = {};
  for (const f of feat) {
    const v0 = class0.map((p) => p[f]);
    const v1 = class1.map((p) => p[f]);
    params0[f] = { mean: meanOf(v0), variance: varianceOf(v0) } as GaussianParams;
    params1[f] = { mean: meanOf(v1), variance: varianceOf(v1) } as GaussianParams;
  }

  return {
    priors: { 0: prior0, 1: prior1 },
    parameters: { 0: params0, 1: params1 },
  };
}

function trainMultinomial(points: Pt[], bins = 6): MultinomialModel {
  const min = -5, max = 5; // workable range given generation
  const class0 = points.filter((p) => p.label === 0);
  const class1 = points.filter((p) => p.label === 1);
  const prior0 = class0.length / points.length;
  const prior1 = class1.length / points.length;

  function empty(): MultinomialFeature { return { bins, counts: Array(bins).fill(0) }; }
  const f0: any = { x: empty(), y: empty(), z: empty() };
  const f1: any = { x: empty(), y: empty(), z: empty() };

  for (const p of class0) {
    f0.x.counts[binFor(p.x, min, max, bins)]++;
    f0.y.counts[binFor(p.y, min, max, bins)]++;
    f0.z.counts[binFor(p.z, min, max, bins)]++;
  }
  for (const p of class1) {
    f1.x.counts[binFor(p.x, min, max, bins)]++;
    f1.y.counts[binFor(p.y, min, max, bins)]++;
    f1.z.counts[binFor(p.z, min, max, bins)]++;
  }

  return {
    priors: { 0: prior0, 1: prior1 },
    features: { 0: f0, 1: f1 },
    meta: { min, max, bins },
  };
}

// =========================
// Prediction
// =========================
function predictGaussian(model: GaussianModel, alpha: number, tp: { x: number; y: number; z: number }) {
  // prior smoothing (Laplace) with small epsilon fallback
  const c0 = Math.max(model.priors[0], 1e-9);
  const c1 = Math.max(model.priors[1], 1e-9);
  let log0 = Math.log(c0 + alpha * 1e-6);
  let log1 = Math.log(c1 + alpha * 1e-6);
  const feat = ["x", "y", "z"] as const;
  for (const f of feat) {
    const p0 = gaussianPDF(tp[f], model.parameters[0][f].mean, model.parameters[0][f].variance);
    const p1 = gaussianPDF(tp[f], model.parameters[1][f].mean, model.parameters[1][f].variance);
    log0 += Math.log(Math.max(p0, 1e-12));
    log1 += Math.log(Math.max(p1, 1e-12));
  }
  const maxLog = Math.max(log0, log1);
  const e0 = Math.exp(log0 - maxLog);
  const e1 = Math.exp(log1 - maxLog);
  const sum = e0 + e1;
  const prob0 = e0 / sum;
  const prob1 = e1 / sum;
  const prediction: 0 | 1 = prob1 > prob0 ? 1 : 0;
  const confidence = Math.max(prob0, prob1);
  return { prediction, confidence, prob0, prob1 };
}

function predictMultinomial(model: MultinomialModel, alpha: number, tp: { x: number; y: number; z: number }) {
  const { min, max, bins } = model.meta;
  const bx = binFor(tp.x, min, max, bins);
  const by = binFor(tp.y, min, max, bins);
  const bz = binFor(tp.z, min, max, bins);

  // Priors (smoothed)
  const p0 = Math.max(model.priors[0], 1e-9);
  const p1 = Math.max(model.priors[1], 1e-9);
  let log0 = Math.log(p0 + alpha * 1e-6);
  let log1 = Math.log(p1 + alpha * 1e-6);

  const f0 = model.features[0];
  const f1 = model.features[1];

  function ll(feature0: MultinomialFeature, feature1: MultinomialFeature, bin: number) {
    const total0 = feature0.counts.reduce((a, b) => a + b, 0);
    const total1 = feature1.counts.reduce((a, b) => a + b, 0);
    const pBin0 = (feature0.counts[bin] + alpha) / (total0 + alpha * feature0.bins);
    const pBin1 = (feature1.counts[bin] + alpha) / (total1 + alpha * feature1.bins);
    return { l0: Math.log(pBin0), l1: Math.log(pBin1) };
  }

  const X = ll(f0.x, f1.x, bx);
  const Y = ll(f0.y, f1.y, by);
  const Z = ll(f0.z, f1.z, bz);

  log0 += X.l0 + Y.l0 + Z.l0;
  log1 += X.l1 + Y.l1 + Z.l1;

  const maxLog = Math.max(log0, log1);
  const e0 = Math.exp(log0 - maxLog);
  const e1 = Math.exp(log1 - maxLog);
  const sum = e0 + e1;
  const prob0 = e0 / sum;
  const prob1 = e1 / sum;
  const prediction: 0 | 1 = prob1 > prob0 ? 1 : 0;
  const confidence = Math.max(prob0, prob1);
  return { prediction, confidence, prob0, prob1 };
}

// =========================
// Main Component
// =========================
export default function NaiveBayes3DSimulator() {
  // Controls
  const [distType, setDistType] = useState<DistType>("gaussian");
  const [alpha, setAlpha] = useState(1.0);
  const [dataDist, setDataDist] = useState<DataDist>("gaussian");

  // Data & model
  const [points, setPoints] = useState<Pt[]>(() => generatePoints("gaussian", 40));
  const [model, setModel] = useState<NBModel>(null);

  // UI state
  const [testPoint, setTestPoint] = useState<[number, number, number] | null>(null);
  const [showProbs, setShowProbs] = useState(false);

  // Metrics
  const [finalPrediction, setFinalPrediction] = useState("-");
  const [confidencePct, setConfidencePct] = useState("-");
  const [probRows, setProbRows] = useState<{ c0: string; c1: string; winner: 0 | 1 | null }>({ c0: "-", c1: "-", winner: null });

  // Train model whenever dependencies change
  const retrain = useCallback((pts: Pt[], dtype: DistType) => {
    if (pts.length === 0) return null as NBModel;
    if (dtype === "gaussian") return { kind: "gaussian", model: trainGaussian(pts) } as NBModel;
    return { kind: "multinomial", model: trainMultinomial(pts, 6) } as NBModel;
  }, []);

  useEffect(() => {
    setModel(retrain(points, distType));
  }, [points, distType, retrain]);

  // Training error
  const trainingError = useMemo(() => {
    if (!model) return null;
    let correct = 0;
    for (const p of points) {
      const res = model.kind === "gaussian" ? predictGaussian(model.model, alpha, p) : predictMultinomial(model.model, alpha, p);
      if ((res.prediction as 0 | 1) === p.label) correct++;
    }
    return 1 - correct / Math.max(1, points.length);
  }, [model, points, alpha]);

  // Actions
  const regenerate = useCallback(() => {
    const pts = generatePoints(dataDist, 40);
    setPoints(pts);
    setTestPoint(null);
    setFinalPrediction("-");
    setConfidencePct("-");
    setProbRows({ c0: "-", c1: "-", winner: null });
  }, [dataDist]);

  const handleTestPoint = useCallback(() => {
    if (!model) return;
    const tp: [number, number, number] = [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
    ];
    const res = model.kind === "gaussian" ? predictGaussian(model.model, alpha, { x: tp[0], y: tp[1], z: tp[2] }) : predictMultinomial(model.model, alpha, { x: tp[0], y: tp[1], z: tp[2] });
    setTestPoint(tp);
    setFinalPrediction(res.prediction === 1 ? "Class 1 (Blue)" : "Class 0 (Red)");
    setConfidencePct((res.confidence * 100).toFixed(1) + "%");
    setProbRows({ c0: (res.prob0 * 100).toFixed(1) + "%", c1: (res.prob1 * 100).toFixed(1) + "%", winner: res.prob1 > res.prob0 ? 1 : 0 });
  }, [model, alpha]);

  const toggleProbBubbles = useCallback(() => {
    setShowProbs((v) => !v);
  }, []);

  // Derived for probability bubbles
  const probBubbleValues = useMemo(() => {
    if (!testPoint || !model) return null as { c0: number; c1: number } | null;
    const res = model.kind === "gaussian" ? predictGaussian(model.model, alpha, { x: testPoint[0], y: testPoint[1], z: testPoint[2] }) : predictMultinomial(model.model, alpha, { x: testPoint[0], y: testPoint[1], z: testPoint[2] });
    return { c0: res.prob0, c1: res.prob1 };
  }, [testPoint, model, alpha]);

  return (
    <div className=" bg-[#f0f2f5] relative overflow-hidden " style={{ height: "100vh", width: "100%" }}>
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">📊 3D Naive Bayes Simulator</h3>
        <p className="text-sm text-slate-600">Naive Bayes classifies points based on probability calculations, assuming features are independent given the class.</p>
        <p className="text-xs italic text-slate-500 mt-2">💡 Watch how the algorithm calculates probabilities for each class based on feature distributions!</p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[350px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Distribution Type:</label>
          <select className="w-full border rounded px-2 py-1 text-sm" value={distType} onChange={(e) => setDistType(e.target.value as DistType)}>
            <option value="gaussian">Gaussian</option>
            <option value="multinomial">Multinomial</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">Smoothing Parameter (α): <span className="font-bold">{alpha.toFixed(1)}</span></label>
          <input className="w-full" type="range" min={0.1} max={5} step={0.1} value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} />
        </div>
        <div className="mb-4">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Data Distribution:</label>
          <select className="w-full border rounded px-2 py-1 text-sm" value={dataDist} onChange={(e) => setDataDist(e.target.value as DataDist)}>
            <option value="gaussian">Gaussian Clusters</option>
            <option value="mixed">Mixed Distributions</option>
            <option value="separated">Well Separated</option>
          </select>
        </div>
        <div className="text-center">
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={regenerate}>🔄 New Points</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={handleTestPoint}>🧪 Test Point</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={toggleProbBubbles}>📈 {showProbs ? "Hide" : "Show"} Probabilities</button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[300px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">📊 Naive Bayes Metrics</h3>
        <div className="my-2">Distribution Type: <span className="font-semibold text-rose-600">{distType === 'gaussian' ? 'Gaussian' : 'Multinomial'}</span></div>
        <div className="my-2">Training Error: <span className="font-semibold text-rose-600">{trainingError !== null ? `${(trainingError * 100).toFixed(1)}%` : '-'}</span></div>
        <div className="my-2">Final Prediction: <span className="font-semibold text-rose-600">{finalPrediction}</span></div>
        <div className="my-2">Confidence: <span className="font-semibold text-rose-600">{confidencePct}</span></div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Class Probabilities:</strong>
          <div className="mt-2 text-[0.8em] space-y-2">
            <div className={`p-1 rounded ${probRows.winner === 0 ? 'bg-yellow-100/60' : 'bg-emerald-100/40'}`}>Class 0 (Red): {probRows.c0}
              <div className="h-2 rounded bg-[#eee] mt-1">
                <div className="h-2 rounded bg-[#ff6b6b]" style={{ width: probRows.c0 === '-' ? '0%' : probRows.c0 }} />
              </div>
            </div>
            <div className={`p-1 rounded ${probRows.winner === 1 ? 'bg-yellow-100/60' : 'bg-emerald-100/40'}`}>Class 1 (Blue): {probRows.c1}
              <div className="h-2 rounded bg-[#eee] mt-1">
                <div className="h-2 rounded bg-[#85c1e9]" style={{ width: probRows.c1 === '-' ? '0%' : probRows.c1 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scene */}
      <Canvas camera={{ fov: 75, position: [8, 8, 8] }} gl={{ antialias: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />

        <GridAndAxes />
        <PointsCloud points={points} />

        {/* Test point sphere (colored by predicted class) */}
        {testPoint && model && (
          (() => {
            const res = model.kind === 'gaussian' ? predictGaussian(model.model, alpha, { x: testPoint[0], y: testPoint[1], z: testPoint[2] }) : predictMultinomial(model.model, alpha, { x: testPoint[0], y: testPoint[1], z: testPoint[2] });
            const color = res.prediction === 0 ? 0xff4444 : 0x4444ff;
            return (
              <mesh position={testPoint}>
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshBasicMaterial color={color} />
              </mesh>
            );
          })()
        )}

        {/* Probability bubbles */}
        {showProbs && <ProbabilityBubbles center={testPoint} probs={probBubbleValues} />}

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}

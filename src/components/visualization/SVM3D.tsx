import React, { useCallback, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D SVM Simulator (React + R3F + TS)
 * Features:
 *  - Kernel: Linear / RBF
 *  - Sliders: C (regularization), Gamma (visible for RBF)
 *  - Buttons: Train SVM, New Points, Test Point
 *  - Scene: point cloud, linear decision plane + margin planes (for linear)
 *  - Metrics: boundary type, support vector count, margin width, SV list
 *
 * Notes:
 *  - No hooks outside <Canvas>
 *  - Only valid R3F/Three props used
 *  - No unsafe access to non-existent properties
 */

// =========================
// Types
// =========================
type Label = -1 | 1;
type Pt = { x: number; y: number; z: number; label: Label };
type KernelType = "linear" | "rbf";

type SVMModel = {
  alpha: number[];                // alpha_i for each training sample
  b: number;                      // bias term
  kernel: (a: Pt, b: Pt) => number;
  kernelType: KernelType;
  supportIndexSet: Set<number>;   // indices where alpha_i > 0
  // Linear-only:
  w?: THREE.Vector3;              // normal vector for plane (if linear)
};

// =========================
// Helpers
// =========================
function dot(a: Pt, b: Pt) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function linearKernel(a: Pt, b: Pt) {
  return dot(a, b);
}

function rbfKernelFactory(gamma: number) {
  return (a: Pt, b: Pt) => {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.exp(-gamma * (dx * dx + dy * dy + dz * dz));
  };
}

function generatePoints(kind: KernelType, count = 40): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 8;
    const y = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;

    let label: Label;
    if (kind === "rbf") {
      // Nonlinear-ish separation
      const decision = x * x * 0.3 + y * y * 0.2 + z * z * 0.1 + (Math.random() - 0.5) * 2;
      label = decision > 0 ? 1 : -1;
    } else {
      // Linear-ish separation
      const decision = x * 0.5 + y * 0.3 + z * 0.2 + (Math.random() - 0.5) * 1.5;
      label = decision > 0 ? 1 : -1;
    }
    pts.push({ x, y, z, label });
  }
  return pts;
}

// =========================
// Simplified SMO SVM training (toy)
// =========================
function trainSVM(points: Pt[], kernelType: KernelType, C: number, gamma: number): SVMModel | null {
  if (points.length === 0) return null;

  const n = points.length;
  const alpha = new Array(n).fill(0);
  let b = 0;
  const maxIterations = 100;
  const tolerance = 1e-3;
  const epsilon = 1e-3;

  const kernel = kernelType === "linear" ? linearKernel : rbfKernelFactory(gamma);

  function f(i: number) {
    let s = 0;
    for (let j = 0; j < n; j++) {
      if (alpha[j] > 0) s += alpha[j] * points[j].label * kernel(points[i], points[j]);
    }
    return s + b;
  }

  function E(i: number) {
    return f(i) - points[i].label;
  }

  let changedAlphas = 0;
  let it = 0;
  do {
    changedAlphas = 0;
    for (let i = 0; i < n; i++) {
      const Ei = E(i);
      if (
        (points[i].label * Ei < -tolerance && alpha[i] < C) ||
        (points[i].label * Ei > tolerance && alpha[i] > 0)
      ) {
        // choose j != i randomly
        let j = i;
        while (j === i) j = Math.floor(Math.random() * n);
        const Ej = E(j);

        const alphaIold = alpha[i];
        const alphaJold = alpha[j];

        // bounds L, H
        let L: number, H: number;
        if (points[i].label !== points[j].label) {
          L = Math.max(0, alpha[j] - alpha[i]);
          H = Math.min(C, C + alpha[j] - alpha[i]);
        } else {
          L = Math.max(0, alpha[i] + alpha[j] - C);
          H = Math.min(C, alpha[i] + alpha[j]);
        }
        if (L === H) continue;

        // eta
        const eta =
          2 * kernel(points[i], points[j]) -
          kernel(points[i], points[i]) -
          kernel(points[j], points[j]);
        if (eta >= 0) continue;

        // update alpha[j]
        alpha[j] = alpha[j] - (points[j].label * (Ei - Ej)) / eta;

        // clip
        if (alpha[j] > H) alpha[j] = H;
        if (alpha[j] < L) alpha[j] = L;

        if (Math.abs(alpha[j] - alphaJold) < epsilon) continue;

        // update alpha[i]
        alpha[i] =
          alpha[i] + points[i].label * points[j].label * (alphaJold - alpha[j]);

        // update b
        const b1 =
          b -
          Ei -
          points[i].label * (alpha[i] - alphaIold) * kernel(points[i], points[i]) -
          points[j].label * (alpha[j] - alphaJold) * kernel(points[i], points[j]);

        const b2 =
          b -
          Ej -
          points[i].label * (alpha[i] - alphaIold) * kernel(points[i], points[j]) -
          points[j].label * (alpha[j] - alphaJold) * kernel(points[j], points[j]);

        if (alpha[i] > 0 && alpha[i] < C) b = b1;
        else if (alpha[j] > 0 && alpha[j] < C) b = b2;
        else b = (b1 + b2) / 2;

        changedAlphas++;
      }
    }
    it++;
  } while (changedAlphas > 0 && it < maxIterations);

  // support vectors = alpha_i > 0
  const supportIndexSet = new Set<number>();
  alpha.forEach((a, i) => {
    if (a > 0) supportIndexSet.add(i);
  });

  // For linear kernel, compute w
  let w: THREE.Vector3 | undefined = undefined;
  if (kernelType === "linear") {
    const vec = new THREE.Vector3(0, 0, 0);
    for (let i = 0; i < n; i++) {
      if (alpha[i] > 0) {
        const s = alpha[i] * points[i].label;
        vec.x += s * points[i].x;
        vec.y += s * points[i].y;
        vec.z += s * points[i].z;
      }
    }
    if (vec.length() > 1e-8) w = vec.clone();
  }

  return { alpha, b, kernel, kernelType, supportIndexSet, w };
}

function predictSVM(model: SVMModel, points: Pt[], p: Pt) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    if (model.alpha[i] > 0) {
      sum += model.alpha[i] * points[i].label * model.kernel(points[i], p);
    }
  }
  sum += model.b;
  const prediction: Label = sum >= 0 ? 1 : -1;
  const confidence = Math.min(Math.abs(sum), 1); // 0..1 toy score
  return { prediction, confidence };
}

// =========================
// Scene pieces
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

function PointsCloud({
  points,
  svSet,
}: {
  points: Pt[];
  svSet: Set<number> | null;
}) {
  return (
    <group>
      {points.map((p, i) => {
        const color = p.label === -1 ? 0xff4444 : 0x4444ff;
        const isSV = svSet ? svSet.has(i) : false;
        return (
          <group key={i} position={[p.x, p.y, p.z]}>
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshBasicMaterial color={color} />
            </mesh>
            {isSV && (
              <mesh>
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshBasicMaterial color={0xf1c40f} wireframe />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function DecisionAndMargins({
  w,
  b,
  size = 10,
}: {
  w: THREE.Vector3 | null;
  b: number;
  size?: number;
}) {
  // If w is null or near-zero, nothing to draw
  const { rotationEuler, position } = useMemo(() => {
    if (!w || w.length() < 1e-8) {
      return {
        rotationEuler: new THREE.Euler(0, 0, 0),
        position: new THREE.Vector3(0, 0, 0),
      };
    }
    const normal = w.clone().normalize();
    // Default plane normal is +Z. Rotate (0,0,1) -> normal
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      normal
    );
    const rotationEuler = new THREE.Euler().setFromQuaternion(q);

    // Decision plane position: distance = -b / |w|
    const dist = -b / w.length();
    const position = normal.clone().multiplyScalar(dist);

    return { rotationEuler, position };
  }, [w, b]);

  if (!w || w.length() < 1e-8) return null;

  const marginOffset = 1 / w.length(); // distance to each margin plane

  // Precompute normal * offset
  const normal = w.clone().normalize();
  const pos1 = position.clone().add(normal.clone().multiplyScalar(marginOffset));
  const pos2 = position.clone().add(normal.clone().multiplyScalar(-marginOffset));

  return (
    <group>
      {/* Decision plane */}
      <mesh position={position} rotation={rotationEuler}>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial
          color={0x3498db}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Margin planes */}
      <mesh position={pos1} rotation={rotationEuler}>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial
          color={0x2ecc71}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          wireframe
        />
      </mesh>
      <mesh position={pos2} rotation={rotationEuler}>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial
          color={0x2ecc71}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          wireframe
        />
      </mesh>
    </group>
  );
}

// =========================
// Main component
// =========================
export default function SVM3DSimulator() {
  // Controls
  const [kernel, setKernel] = useState<KernelType>("linear");
  const [C, setC] = useState(1.0);
  const [gamma, setGamma] = useState(1.0);

  // Data / Model
  const [points, setPoints] = useState<Pt[]>(() => generatePoints("linear", 40));
  const [model, setModel] = useState<SVMModel | null>(null);

  // Viz
  const [testPoint, setTestPoint] = useState<[number, number, number] | null>(null);
  const [showTestPoint, setShowTestPoint] = useState(false);

  // Metrics panel
  const boundaryType = model ? (model.kernelType === "linear" ? "Linear Plane" : "Non-linear (RBF)") : "-";
  const svCount = model ? model.supportIndexSet.size : "-";
  const marginWidth =
    model && model.kernelType === "linear" && model.w && model.w.length() > 1e-8
      ? (2 / model.w.length()).toFixed(3)
      : model && model.kernelType === "rbf"
      ? "N/A (RBF)"
      : "-";

  // Derived for UI list
  const supportVectorsList = useMemo(() => {
    if (!model) return [];
    const out: { idx: number; x: number; y: number; z: number }[] = [];
    model.supportIndexSet.forEach((idx) => {
      const p = points[idx];
      out.push({ idx, x: p.x, y: p.y, z: p.z });
    });
    return out;
  }, [model, points]);

  // Actions
  const regenerate = useCallback(() => {
    const pts = generatePoints(kernel, 40);
    setPoints(pts);
    setModel(null);
    setShowTestPoint(false);
    setTestPoint(null);
  }, [kernel]);

  const doTrain = useCallback(() => {
    const m = trainSVM(points, kernel, C, gamma);
    setModel(m);
    setShowTestPoint(false);
    setTestPoint(null);
  }, [points, kernel, C, gamma]);

  const doTest = useCallback(() => {
    if (!model) return;
    const tp: [number, number, number] = [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
    ];
    const res = predictSVM(model, points, { x: tp[0], y: tp[1], z: tp[2], label: 1 });
    // Show ephemeral test marker
    setTestPoint(tp);
    setShowTestPoint(true);
    setTimeout(() => setShowTestPoint(false), 3000);

    // Update the small “final prediction / confidence” panel instantly
    const predLabel = res.prediction === 1 ? "Class 1 (Blue)" : "Class 0 (Red)";
    const confPct = (res.confidence * 100).toFixed(1) + "%";
    // We'll attach these to the DOM-like panel via state-less reads:
    const predEl = document.getElementById("final-prediction");
    const confEl = document.getElementById("confidence");
    if (predEl) predEl.textContent = predLabel;
    if (confEl) confEl.textContent = confPct;
  }, [model, points]);

  // For linear visualization
  const wVec = model?.kernelType === "linear" ? model?.w ?? null : null;
  const bVal = model?.b ?? 0;

  return (
    <div className=" bg-[#f0f2f5] relative overflow-hidden" style={{ width: "100%", height: "100vh" }}>
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">
          🧠 3D SVM Simulator
        </h3>
        <p className="text-sm text-slate-600">
          Support Vector Machine finds the optimal hyperplane that maximizes the margin between classes. Support vectors are the critical data points.
        </p>
        <p className="text-xs italic text-slate-500 mt-2">
          💡 Watch how the decision boundary adjusts to maximize the margin between classes!
        </p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[350px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Kernel Type:</label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={kernel}
            onChange={(e) => setKernel(e.target.value as KernelType)}
          >
            <option value="linear">Linear</option>
            <option value="rbf">RBF (Non-linear)</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">
            Regularization (C): <span className="font-bold">{C.toFixed(1)}</span>
          </label>
          <input
            className="w-full"
            type="range"
            min={0.1}
            max={10}
            step={0.1}
            value={C}
            onChange={(e) => setC(parseFloat(e.target.value))}
          />
        </div>

        {kernel === "rbf" && (
          <div className="mb-3">
            <label className="block text-slate-700 text-sm font-semibold">
              Gamma (RBF): <span className="font-bold">{gamma.toFixed(1)}</span>
            </label>
            <input
              className="w-full"
              type="range"
              min={0.1}
              max={5}
              step={0.1}
              value={gamma}
              onChange={(e) => setGamma(parseFloat(e.target.value))}
            />
          </div>
        )}

        <div className="text-center mt-2">
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={doTrain}>
            🧠 Train SVM
          </button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={regenerate}>
            🔄 New Points
          </button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={doTest} disabled={!model}>
            🧪 Test Point
          </button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[300px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">
          📊 SVM Metrics
        </h3>
        <div className="my-2">
          Decision Boundary: <span className="font-semibold text-rose-600">{boundaryType}</span>
        </div>
        <div className="my-2">
          Support Vectors: <span className="font-semibold text-rose-600">{svCount as any}</span>
        </div>
        <div className="my-2">
          Margin Width: <span className="font-semibold text-rose-600">{marginWidth as any}</span>
        </div>
        <div className="my-3">
          Final Prediction: <span id="final-prediction" className="font-semibold text-rose-600">-</span>
        </div>
        <div className="my-3">
          Confidence: <span id="confidence" className="font-semibold text-rose-600">-</span>
        </div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Support Vectors:</strong>
          <div className="mt-2 text-[0.8em] space-y-1">
            {supportVectorsList.length ? (
              supportVectorsList.map((sv) => (
                <div key={sv.idx} className="support-vector bg-emerald-100/40 p-1 rounded">
                  SV {sv.idx + 1}: ({sv.x.toFixed(2)}, {sv.y.toFixed(2)}, {sv.z.toFixed(2)})
                </div>
              ))
            ) : (
              <div>-</div>
            )}
          </div>
        </div>
      </div>

      {/* Scene */}
      <Canvas camera={{ fov: 75, position: [8, 8, 8] }} gl={{ antialias: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />

        <GridAndAxes />
        <PointsCloud points={points} svSet={model ? model.supportIndexSet : null} />

        {/* For linear kernel, show the decision plane + margins */}
        {model && model.kernelType === "linear" && (
          <DecisionAndMargins w={model.w ?? null} b={model.b} size={10} />
        )}

        {/* Temporary test point marker */}
        {showTestPoint && testPoint && (
          <mesh position={testPoint}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial color={0x00ff00} wireframe />
          </mesh>
        )}

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}

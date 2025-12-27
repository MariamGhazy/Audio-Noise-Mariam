import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// =========================
// Types
// =========================

type Point = {
  x: number;
  y: number;
  z: number;
  label: 0 | 1;
  initialPrediction: number;
  currentPrediction: number;
  residual?: number;
};

type TreeNode =
  | {
      isLeaf: true;
      prediction: number;
      samples: number;
    }
  | {
      isLeaf: false;
      feature: keyof Pick<Point, "x" | "y" | "z">;
      threshold: number;
      left: TreeNode;
      right: TreeNode;
      samples: number;
    };

type GBModel = {
  trees: TreeNode[];
  learningRate: number;
};

// =========================
// Helper math
// =========================
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

function calculateGini(data: Point[]) {
  if (data.length === 0) return 0;
  const counts: Record<string, number> = {};
  for (const p of data) counts[p.label] = (counts[p.label] || 0) + 1;
  let sum = 0;
  for (const k in counts) {
    const prob = counts[k]! / data.length;
    sum += prob * prob;
  }
  return 1 - sum;
}

function isSplitNode(node: TreeNode): node is Extract<TreeNode, { isLeaf: false }> {
  return !node.isLeaf;
}

function predictWithTree(tree: TreeNode, point: Point): number {
  if (!isSplitNode(tree)) return tree.prediction;
  const featureVal = point[tree.feature];
  return featureVal <= tree.threshold
    ? predictWithTree(tree.left, point)
    : predictWithTree(tree.right, point);
}

function predictWithGB(model: GBModel | null, point: Point) {
  if (!model || model.trees.length === 0)
    return { prediction: 0 as 0 | 1, confidence: 0, rawPrediction: 0, probability: 0.5 };
  let raw = 0;
  for (const t of model.trees) raw += model.learningRate * predictWithTree(t, point);
  const probability = sigmoid(raw);
  const prediction = (probability > 0.5 ? 1 : 0) as 0 | 1;
  const confidence = Math.abs(probability - 0.5) * 2;
  return { prediction, confidence, rawPrediction: raw, probability };
}

function trainTree(data: Point[], maxDepth: number, depth = 0): TreeNode {
  if (depth >= maxDepth || data.length <= 2) {
    const avgResidual = data.reduce((s, p) => s + (p.residual || 0), 0) / (data.length || 1);
    return { isLeaf: true, prediction: avgResidual, samples: data.length };
  }

  let bestSplit: { feature: "x" | "y" | "z"; threshold: number; left: Point[]; right: Point[] } | null = null;
  let bestGini = Infinity;
  const features: ("x" | "y" | "z")[] = ["x", "y", "z"];

  for (const feature of features) {
    const values = data.map((p) => p[feature]).sort((a, b) => a - b);
    const uniqueValues = Array.from(new Set(values));
    for (let i = 0; i < uniqueValues.length - 1; i++) {
      const threshold = (uniqueValues[i]! + uniqueValues[i + 1]!) / 2;
      const left = data.filter((p) => p[feature] <= threshold);
      const right = data.filter((p) => p[feature] > threshold);
      if (left.length === 0 || right.length === 0) continue;
      const gLeft = calculateGini(left);
      const gRight = calculateGini(right);
      const wG = (left.length / data.length) * gLeft + (right.length / data.length) * gRight;
      if (wG < bestGini) {
        bestGini = wG;
        bestSplit = { feature, threshold, left, right };
      }
    }
  }

  if (!bestSplit) {
    const avgResidual = data.reduce((s, p) => s + (p.residual || 0), 0) / (data.length || 1);
    return { isLeaf: true, prediction: avgResidual, samples: data.length };
  }

  return {
    isLeaf: false,
    feature: bestSplit.feature,
    threshold: bestSplit.threshold,
    left: trainTree(bestSplit.left, maxDepth, depth + 1),
    right: trainTree(bestSplit.right, maxDepth, depth + 1),
    samples: data.length,
  };
}

// =========================
// r3f Scene bits
// =========================

function PointsCloud({ points }: { points: Point[] }) {
  return (
    <group>
      {points.map((p, i) => {
        // Residual-based color mapping (updated externally)
        const color = new THREE.Color();
        const residual = p.residual ?? 0;
        const intensity = Math.min(Math.abs(residual) * 5, 1);
        if (residual > 0) color.setRGB(0, 0, 0.3 + 0.7 * intensity); // Under-predicted -> bluer
        else color.setRGB(0.3 + 0.7 * intensity, 0, 0); // Over-predicted -> redder
        return (
          <mesh key={i} position={[p.x, p.y, p.z]}> 
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshBasicMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}

function GridAndAxes() {
  const gridRef = useRef<THREE.GridHelper | null>(null);
  return (
    <group>
      {/* GridHelper */}
      {/* @ts-ignore - Drei doesn't export a helper, so use primitive */}
      <primitive ref={gridRef} object={new THREE.GridHelper(10, 10, 0x888888, 0x444444)} />
      {/* AxesHelper */}
      {/* @ts-ignore */}
      <primitive object={new THREE.AxesHelper(5)} />
    </group>
  );
}

function SplitPlane({ axis, threshold, color, opacity = 0.1 }: { axis: "x" | "y" | "z"; threshold: number; color: string | number; opacity?: number }) {
  const rotation = useMemo(() => {
    if (axis === "x") return [0, Math.PI / 2, 0] as [number, number, number];
    if (axis === "y") return [Math.PI / 2, 0, 0] as [number, number, number];
    return [0, 0, 0] as [number, number, number];
  }, [axis]);

  const position = useMemo(() => {
    if (axis === "x") return [threshold, 0, 0] as [number, number, number];
    if (axis === "y") return [0, threshold, 0] as [number, number, number];
    return [0, 0, threshold] as [number, number, number];
  }, [axis, threshold]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  );
}

// Flatten only the root split (for matching the original viz behavior)
function CanvasTicker({ testMarker, onExpire }: { testMarker: { until: number } | null; onExpire: () => void }) {
  useFrame(() => {
    if (testMarker && Date.now() > testMarker.until) onExpire();
  });
  return null;
}

function firstSplitOf(tree: TreeNode | null): { axis: "x" | "y" | "z"; threshold: number } | null {
  if (!tree) return null;
  if (!isSplitNode(tree)) return null;
  return { axis: tree.feature, threshold: tree.threshold };
};

// =========================
// UI component
// =========================

const TREE_COLORS = [
  0xff6b6b, 0x4ecdc4, 0x45b7d1, 0x96ceb4, 0xffeaa7,
  0xdda0dd, 0x98d8c8, 0xf7dc6f, 0xbb8fce, 0x85c1e9,
  0xf1948a, 0x85c1e9, 0x73c6b6, 0xbb8fce, 0xf8c471,
  0x82e0aa, 0xf0b27a, 0xc39bd3, 0x7dcea0, 0xf5b7b1,
];

function useRandomPoints(initialCount = 40) {
  const [points, setPoints] = useState<Point[]>([]);

  const regenerate = useCallback((count = initialCount) => {
    const next: Point[] = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      const decisionValue = x * x * 0.3 + y * y * 0.2 + z * z * 0.1 + (Math.random() - 0.5) * 2;
      const label = (decisionValue > 0 ? 1 : 0) as 0 | 1;
      next.push({ x, y, z, label, initialPrediction: 0, currentPrediction: 0 });
    }
    setPoints(next);
  }, [initialCount]);

  useEffect(() => {
    regenerate(initialCount);
  }, [initialCount, regenerate]);

  return { points, setPoints, regenerate };
}

function updateResiduals(inPoints: Point[]) {
  return inPoints.map((p) => {
    const prob = sigmoid(p.currentPrediction);
    const residual = p.label - prob;
    return { ...p, residual } as Point;
  });
}

function trainGB(points: Point[], treeCount: number, learningRate: number, maxDepth: number) {
  const model: GBModel = { trees: [], learningRate };
  // Reset predictions
  let work = points.map((p) => ({ ...p, currentPrediction: 0 }));

  for (let i = 0; i < treeCount; i++) {
    // Calculate residuals
    work = updateResiduals(work);
    // Train tree on residuals
    const tree = trainTree(work, maxDepth);
    model.trees.push(tree);
    // Update predictions
    work = work.map((p) => ({ ...p, currentPrediction: p.currentPrediction + learningRate * predictWithTree(tree, p) }));
  }

  // Final residual coloring pass for visualization
  work = updateResiduals(work);
  return { model, updatedPoints: work };
}

export default function GradientBoostingSimulator3D() {
  // Controls
  const [treeCount, setTreeCount] = useState(10);
  const [learningRate, setLearningRate] = useState(0.1);
  const [maxDepth, setMaxDepth] = useState<1 | 2 | 3>(2);

  // Data/model
  const { points, setPoints, regenerate } = useRandomPoints(40);
  const [model, setModel] = useState<GBModel | null>(null);
  const [currentTreeIndex, setCurrentTreeIndex] = useState(0);

  // Derived metrics
  const trainingError = useMemo(() => {
    if (!model) return null;
    let correct = 0;
    for (const p of points) {
      const res = predictWithGB(model, p);
      if (res.prediction === p.label) correct++;
    }
    return 1 - correct / (points.length || 1);
  }, [model, points]);

  const treeRootSplits = useMemo(() => {
    if (!model) return [] as { axis: "x" | "y" | "z"; threshold: number }[];
    return model.trees.map((t) => firstSplitOf(t)).filter(Boolean) as { axis: "x" | "y" | "z"; threshold: number }[];
  }, [model]);

  // Actions
  const handleTrain = useCallback(() => {
    const { model: m, updatedPoints } = trainGB(points, treeCount, learningRate, maxDepth);
    setModel(m);
    setPoints(updatedPoints);
    setCurrentTreeIndex(0);
  }, [points, treeCount, learningRate, maxDepth, setPoints]);

  const handleNextTree = useCallback(() => {
    if (!model) return;
    setCurrentTreeIndex((i) => (i + 1) % model.trees.length);
    // Update residual coloring for the current tree focus
    setPoints((prev) => updateResiduals(prev));
  }, [model, setPoints]);

  const handleTestPoint = useCallback(() => {
    if (!model) return;
    const testPoint: Point = {
      x: (Math.random() - 0.5) * 8,
      y: (Math.random() - 0.5) * 8,
      z: (Math.random() - 0.5) * 8,
      label: 0,
      initialPrediction: 0,
      currentPrediction: 0,
    };
    const result = predictWithGB(model, testPoint);
    // Flash a wireframe sphere for 3s — done by toggling local overlay state
    setTestMarker({
      position: [testPoint.x, testPoint.y, testPoint.z],
      until: Date.now() + 3000,
      label: result.prediction === 1 ? "Class 1 (Blue)" : "Class 0 (Red)",
      confidence: (result.confidence * 100).toFixed(1) + "%",
    });
  }, [model]);

  const [testMarker, setTestMarker] = useState<{
    position: [number, number, number];
    until: number;
    label: string;
    confidence: string;
  } | null>(null);

  // (moved to <CanvasTicker /> inside <Canvas>)



  // Ambient/directional lights color/intensity
  const ambient = 0.6;
  const directional = 0.8;

  return (
    <div className="  bg-[#f0f2f5] relative overflow-hidden" style={{height: "100vh", width: "100%",}}>
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">🌳 3D Gradient Boosting Simulator</h3>
        <p className="text-sm text-slate-600">Gradient Boosting builds an ensemble of weak learners sequentially, with each new learner focusing on the errors of the previous ones.</p>
        <p className="text-xs italic text-slate-500 mt-2">💡 Watch how the model improves with each tree as it focuses on previously misclassified points!</p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[350px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">Number of Trees: <span className="font-bold" id="tree-count-value">{treeCount}</span></label>
          <input className="w-full" type="range" min={1} max={20} step={1} value={treeCount} onChange={(e) => setTreeCount(parseInt(e.target.value))} />
        </div>
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">Learning Rate: <span className="font-bold" id="learning-rate-value">{learningRate.toFixed(2)}</span></label>
          <input className="w-full" type="range" min={0.01} max={1} step={0.01} value={learningRate} onChange={(e) => setLearningRate(parseFloat(e.target.value))} />
        </div>
        <div className="mb-4">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Max Depth per Tree:</label>
          <select className="w-full border rounded px-2 py-1 text-sm" value={maxDepth} onChange={(e) => setMaxDepth(parseInt(e.target.value) as 1 | 2 | 3)}>
            <option value={1}>1 Level (Stumps)</option>
            <option value={2}>2 Levels</option>
            <option value={3}>3 Levels</option>
          </select>
        </div>
        <div className="text-center">
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={handleTrain}>🌳 Train Boosted Model</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={() => { regenerate(); setModel(null); setCurrentTreeIndex(0); }}>🔄 New Points</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={handleTestPoint}>🧪 Test Point</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={handleNextTree}>⏭️ Next Tree</button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[300px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">📊 Gradient Boosting Metrics</h3>
        <div className="my-2">Current Tree: <span className="font-semibold text-rose-600">{model ? `${currentTreeIndex + 1}/${model.trees.length}` : "-"}</span></div>
        <div className="my-2">Training Error: <span className="font-semibold text-rose-600">{model && trainingError !== null ? `${(trainingError * 100).toFixed(1)}%` : "-"}</span></div>
        <div className="my-2">Final Prediction: <span className="font-semibold text-rose-600">{testMarker ? testMarker.label : "-"}</span></div>
        <div className="my-2">Confidence: <span className="font-semibold text-rose-600">{testMarker ? testMarker.confidence : "-"}</span></div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Tree Contributions:</strong>
          <div className="mt-2 text-[0.8em]">
            {model ? (
              model.trees.map((t, idx) => (
                <div key={idx} className={`my-1 p-1 rounded ${idx === currentTreeIndex ? "bg-yellow-100/60" : "bg-emerald-100/40"}`}>
                  Tree {idx + 1}: {t.isLeaf ? "Leaf node" : `Split on ${(t as any).feature} at ${(t as any).threshold.toFixed(2)}`}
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
        <ambientLight intensity={ambient} />
        <directionalLight position={[10, 10, 5]} intensity={directional} />

        <GridAndAxes />
        <PointsCloud points={points} />

        {/* Historical planes (root splits of all trees) */}
        {treeRootSplits.map((s, i) => (
          <SplitPlane key={`plane-${i}`} axis={s.axis} threshold={s.threshold} color={TREE_COLORS[i % TREE_COLORS.length]} opacity={i === currentTreeIndex ? 0.3 : 0.1} />
        ))}

        {/* Controls */}
        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}
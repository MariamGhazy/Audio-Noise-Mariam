import React, { useCallback, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D Random Forest Simulator – React (r3f + TS)
 * - Sliders: number of trees (1–10), features per tree (1–3)
 * - Select: max depth per tree (2/3/4)
 * - Buttons: Train Forest, New Points, Test Point
 * - Scene: colored point cloud + translucent plane for each tree’s first split
 * - Panel: final prediction, confidence, agreement, per-tree votes
 *
 * Fix: Uses a discriminated union + type guard so TS narrows SplitNode fields.
 */

// =========================
// Types
// =========================

type Axis = "x" | "y" | "z";

type Pt = { x: number; y: number; z: number; label: 0 | 1 };

type LeafNode = { isLeaf: true; prediction: 0 | 1; samples: number };

type SplitNode = {
  isLeaf: false;
  feature: Axis;
  threshold: number;
  left: TreeNode;
  right: TreeNode;
  samples: number;
};

type TreeNode = LeafNode | SplitNode;

function isSplitNode(n: TreeNode): n is SplitNode {
  return n.isLeaf === false;
}

function firstSplitOf(tree: TreeNode | null): { axis: Axis; threshold: number } | null {
  if (!tree || !isSplitNode(tree)) return null;
  return { axis: tree.feature, threshold: tree.threshold };
}

// =========================
// Colors
// =========================

const TREE_COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7",
  "#DDA0DD", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9",
];

// =========================
// Data generation & metrics
// =========================

function generatePoints(count = 40): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 8;
    const y = (Math.random() - 0.5) * 8;
    const z = (Math.random() - 0.5) * 8;
    const decisionValue = x * x * 0.3 + y * y * 0.2 + z * z * 0.1 + (Math.random() - 0.5) * 2;
    const label: 0 | 1 = decisionValue > 0 ? 1 : 0;
    pts.push({ x, y, z, label });
  }
  return pts;
}

function gini(points: Pt[]): number {
  if (points.length === 0) return 0;
  let c0 = 0;
  for (const p of points) if (p.label === 0) c0++;
  const c1 = points.length - c0;
  const p0 = c0 / points.length;
  const p1 = c1 / points.length;
  return 1 - (p0 * p0 + p1 * p1);
}

function bootstrapSample<T>(arr: T[]): T[] {
  const n = arr.length;
  const out: T[] = [];
  for (let i = 0; i < n; i++) out.push(arr[Math.floor(Math.random() * n)]);
  return out;
}

function randomFeatures(k: number): Axis[] {
  const all: Axis[] = ["x", "y", "z"];
  const shuffled = [...all].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(k, all.length));
}

// =========================
// Training & prediction
// =========================

function trainTree(data: Pt[], availableFeatures: Axis[], maxDepth: number, depth = 0): TreeNode {
  if (depth >= maxDepth || data.length <= 2) {
    let c0 = 0;
    for (const p of data) if (p.label === 0) c0++;
    const c1 = data.length - c0;
    return { isLeaf: true, prediction: c1 > c0 ? 1 : 0, samples: data.length };
  }

  let best: { feature: Axis; threshold: number; left: Pt[]; right: Pt[] } | null = null;
  let bestG = Infinity;

  for (const f of availableFeatures) {
    const vals = data.map((p) => p[f]).sort((a, b) => a - b);
    const uniq: number[] = [];
    for (const v of vals) if (uniq.length === 0 || uniq[uniq.length - 1] !== v) uniq.push(v);

    for (let i = 0; i < uniq.length - 1; i++) {
      const t = (uniq[i] + uniq[i + 1]) / 2;
      const left = data.filter((p) => p[f] <= t);
      const right = data.filter((p) => p[f] > t);
      if (!left.length || !right.length) continue;

      const g = (left.length / data.length) * gini(left) + (right.length / data.length) * gini(right);
      if (g < bestG) {
        bestG = g;
        best = { feature: f, threshold: t, left, right };
      }
    }
  }

  if (!best) {
    let c0 = 0;
    for (const p of data) if (p.label === 0) c0++;
    const c1 = data.length - c0;
    return { isLeaf: true, prediction: c1 > c0 ? 1 : 0, samples: data.length };
  }

  return {
    isLeaf: false,
    feature: best.feature,
    threshold: best.threshold,
    left: trainTree(best.left, availableFeatures, maxDepth, depth + 1),
    right: trainTree(best.right, availableFeatures, maxDepth, depth + 1),
    samples: data.length,
  };
}

function predictWithTree(tree: TreeNode, point: Pt): 0 | 1 {
  if (!isSplitNode(tree)) {
    // Leaf path
    return tree.prediction;
  }
  // Split path (narrowed to SplitNode)
  const v = point[tree.feature];
  return v <= tree.threshold ? predictWithTree(tree.left, point) : predictWithTree(tree.right, point);
}

// =========================
/** Scene pieces */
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

function SplitPlane({
  axis,
  threshold,
  color = "#00ff00",
  opacity = 0.15,
}: {
  axis: Axis;
  threshold: number;
  color?: string;
  opacity?: number;
}) {
  const rotation: [number, number, number] =
    axis === "x" ? [0, Math.PI / 2, 0] : axis === "y" ? [Math.PI / 2, 0, 0] : [0, 0, 0];
  const position: [number, number, number] =
    axis === "x" ? [threshold, 0, 0] : axis === "y" ? [0, threshold, 0] : [0, 0, threshold];

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  );
}

// =========================
/** Main component */
// =========================

export default function RandomForest3DSimulator() {
  // Controls
  const [treeCount, setTreeCount] = useState(5);
  const [featuresPerTree, setFeaturesPerTree] = useState(2);
  const [maxDepth, setMaxDepth] = useState(3);

  // Data & forest
  const [points, setPoints] = useState<Pt[]>(() => generatePoints(40));
  const [trees, setTrees] = useState<TreeNode[]>([]);
  const [planes, setPlanes] = useState<{ axis: Axis; threshold: number; color: string }[]>([]);

  // Test / metrics
  const [testPoint, setTestPoint] = useState<[number, number, number] | null>(null);
  const [showTestPoint, setShowTestPoint] = useState(false);
  const [finalPrediction, setFinalPrediction] = useState("-");
  const [confidencePct, setConfidencePct] = useState("-");
  const [agreement, setAgreement] = useState("-");
  const [votesList, setVotesList] = useState<number[] | null>(null);

  // Actions
  const regenerate = useCallback(() => {
    setPoints(generatePoints(40));
    setTrees([]);
    setPlanes([]);
    setFinalPrediction("-");
    setConfidencePct("-");
    setAgreement("-");
    setVotesList(null);
    setShowTestPoint(false);
    setTestPoint(null);
  }, []);

  const train = useCallback(() => {
    const forest: TreeNode[] = [];
    const visPlanes: { axis: Axis; threshold: number; color: string }[] = [];

    for (let i = 0; i < treeCount; i++) {
      const sample = bootstrapSample(points);
      const feats = randomFeatures(featuresPerTree);
      const t = trainTree(sample, feats, maxDepth);
      forest.push(t);

      const first = firstSplitOf(t);
      if (first) visPlanes.push({ axis: first.axis, threshold: first.threshold, color: TREE_COLORS[i % TREE_COLORS.length] });
    }

    setTrees(forest);
    setPlanes(visPlanes);
    setFinalPrediction("-");
    setConfidencePct("-");
    setAgreement("-");
    setVotesList(null);
    setShowTestPoint(false);
    setTestPoint(null);
  }, [points, treeCount, featuresPerTree, maxDepth]);

  const test = useCallback(() => {
    if (trees.length === 0) return;

    const tp: [number, number, number] = [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
    ];
    const pt: Pt = { x: tp[0], y: tp[1], z: tp[2], label: 0 } as Pt; // label unused

    const votes = trees.map((t) => predictWithTree(t, pt));
    let c0 = 0;
    for (const v of votes) if (v === 0) c0++;
    const c1 = votes.length - c0;

    const pred = c1 > c0 ? 1 : 0;
    const conf = Math.max(c0, c1) / Math.max(1, trees.length);

    setVotesList(votes);
    setFinalPrediction(pred === 1 ? "Class 1 (Blue)" : "Class 0 (Red)");
    setConfidencePct((conf * 100).toFixed(1) + "%");
    setAgreement(`${Math.max(c0, c1)}/${trees.length} trees`);

    setTestPoint(tp);
    setShowTestPoint(true);
    // Hide the test sphere after ~3s
    setTimeout(() => setShowTestPoint(false), 3000);
  }, [trees]);

  // Derived: majority vote for vote coloring
  const majorityVote = useMemo(() => {
    if (!votesList) return null;
    let c0 = 0;
    for (const v of votesList) if (v === 0) c0++;
    const c1 = votesList.length - c0;
    return c1 > c0 ? 1 : 0;
  }, [votesList]);

  return (
    <div className=" bg-[#f0f2f5] relative overflow-hidden" style={{ height: "100vh", width: "100%" }}>
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">🌳 3D Random Forest Simulator</h3>
        <p className="text-sm text-slate-600">
          Multiple decision trees work together through majority voting. Each tree sees different data and features.
        </p>
        <p className="text-xs italic text-slate-500 mt-2">💡 Watch how multiple weak trees combine to make strong predictions!</p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[350px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">
            Number of Trees: <span className="font-bold">{treeCount}</span>
          </label>
          <input
            className="w-full"
            type="range"
            min={1}
            max={10}
            step={1}
            value={treeCount}
            onChange={(e) => setTreeCount(parseInt(e.target.value))}
          />
        </div>

        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">
            Features per Tree: <span className="font-bold">{featuresPerTree}</span>
          </label>
          <input
            className="w-full"
            type="range"
            min={1}
            max={3}
            step={1}
            value={featuresPerTree}
            onChange={(e) => setFeaturesPerTree(parseInt(e.target.value))}
          />
        </div>

        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Max Depth per Tree:</label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={maxDepth}
            onChange={(e) => setMaxDepth(parseInt(e.target.value))}
          >
            <option value={2}>2 Levels</option>
            <option value={3}>3 Levels</option>
            <option value={4}>4 Levels</option>
          </select>
        </div>

        <div className="text-center mt-2">
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={train}>
            🌲 Train Forest
          </button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={regenerate}>
            🔄 New Points
          </button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={test}>
            🧪 Test Point
          </button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[300px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">📊 Forest Metrics</h3>
        <div className="my-2">
          Final Prediction: <span className="font-semibold text-rose-600">{finalPrediction}</span>
        </div>
        <div className="my-2">
          Confidence: <span className="font-semibold text-rose-600">{confidencePct}</span>
        </div>
        <div className="my-2">
          Trees in Agreement: <span className="font-semibold text-rose-600">{agreement}</span>
        </div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Tree Votes:</strong>
          <div className="mt-2 text-[0.8em] space-y-1">
            {votesList ? (
              votesList.map((v, i) => {
                const correct = majorityVote === null ? false : v === majorityVote;
                return (
                  <div
                    key={i}
                    className={`p-1 rounded ${correct ? "bg-emerald-100/60" : "bg-rose-100/60"}`}
                  >
                    Tree {i + 1}: {v === 1 ? "Class 1" : "Class 0"}
                  </div>
                );
              })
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
        <PointsCloud points={points} />

        {/* Each tree's first split as a translucent plane */}
        {planes.map((p, i) => (
          <SplitPlane key={i} axis={p.axis} threshold={p.threshold} color={p.color} opacity={0.15} />
        ))}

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

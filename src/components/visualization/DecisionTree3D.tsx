import React, { useCallback, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D Decision Tree Simulator – React (r3f)
 * Preserves original features:
 *  - Split axis (x/y/z) selector
 *  - Threshold slider (plane position)
 *  - Max depth selector (kept for UI parity)
 *  - "Suggest Best Split" (greedy threshold search on chosen axis)
 *  - "New Points" (regenerate dataset)
 *  - Live metrics: weighted gini, left/right samples + gini, tree structure text
 */

type Axis = "x" | "y" | "z";
type Pt = { x: number; y: number; z: number; label: 0 | 1 };

// =============== Helpers ===============
function generatePoints(count = 30): Pt[] {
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

function giniOf(points: Pt[]) {
  if (points.length === 0) return 0;
  let c0 = 0;
  for (const p of points) if (p.label === 0) c0++;
  const c1 = points.length - c0;
  const p0 = c0 / points.length;
  const p1 = c1 / points.length;
  return 1 - (p0 * p0 + p1 * p1);
}

function splitBy(points: Pt[], axis: Axis, threshold: number) {
  const left = points.filter((p) => p[axis] <= threshold);
  const right = points.filter((p) => p[axis] > threshold);
  return { left, right };
}

function computeMetrics(points: Pt[], axis: Axis, threshold: number) {
  const { left, right } = splitBy(points, axis, threshold);
  const gLeft = giniOf(left);
  const gRight = giniOf(right);
  const w = points.length === 0 ? 0 : (left.length / points.length) * gLeft + (right.length / points.length) * gRight;

  const leftRed = left.filter((p) => p.label === 0).length;
  const leftBlue = left.length - leftRed;
  const rightRed = right.filter((p) => p.label === 0).length;
  const rightBlue = right.length - rightRed;

  const structure = `Root: ${points.length} samples\n` +
    `├─ Split: ${axis} ≤ ${threshold.toFixed(2)}\n` +
    `   ├─ Left: ${left.length} samples\n` +
    `   │  (🔴 ${leftRed} | 🔵 ${leftBlue})\n` +
    `   └─ Right: ${right.length} samples\n` +
    `      (🔴 ${rightRed} | 🔵 ${rightBlue})`;

  return {
    leftCount: left.length,
    rightCount: right.length,
    gLeft,
    gRight,
    weighted: w,
    structure,
  };
}

function suggestBestThreshold(points: Pt[], axis: Axis) {
  if (points.length === 0) return 0;
  const values = points.map((p) => p[axis]).sort((a, b) => a - b);
  const uniq: number[] = [];
  for (let v of values) if (uniq.length === 0 || uniq[uniq.length - 1] !== v) uniq.push(v);
  if (uniq.length < 2) return uniq[0] ?? 0;

  let best = uniq[0];
  let bestG = Infinity;
  for (let i = 0; i < uniq.length - 1; i++) {
    const t = (uniq[i] + uniq[i + 1]) / 2;
    const { left, right } = splitBy(points, axis, t);
    if (!left.length || !right.length) continue;
    const g = (left.length / points.length) * giniOf(left) + (right.length / points.length) * giniOf(right);
    if (g < bestG) {
      bestG = g;
      best = t;
    }
  }
  return best;
}

// =============== Scene Pieces ===============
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

function SplitPlane({ axis, threshold }: { axis: Axis; threshold: number }) {
  const rotation: [number, number, number] =
    axis === "x" ? [0, Math.PI / 2, 0] : axis === "y" ? [Math.PI / 2, 0, 0] : [0, 0, 0];
  const position: [number, number, number] =
    axis === "x" ? [threshold, 0, 0] : axis === "y" ? [0, threshold, 0] : [0, 0, threshold];

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial color={0x00ff00} transparent opacity={0.2} side={THREE.DoubleSide} />
    </mesh>
  );
}

// =============== Main Component ===============
export default function DecisionTree3DSimulator() {
  // UI state
  const [axis, setAxis] = useState<Axis>("x");
  const [threshold, setThreshold] = useState(0);
  const [maxDepth, setMaxDepth] = useState(3); // kept for parity

  const [points, setPoints] = useState<Pt[]>(() => generatePoints(30));

  // Metrics
  const metrics = useMemo(() => computeMetrics(points, axis, threshold), [points, axis, threshold]);

  // Actions
  const regenerate = useCallback(() => {
    setPoints(generatePoints(30));
  }, []);

  const suggest = useCallback(() => {
    const t = suggestBestThreshold(points, axis);
    setThreshold(parseFloat(t.toFixed(2)));
  }, [points, axis]);

  return (
    <div className="bg-[#f0f2f5] relative overflow-hidden" style={{ height: "100vh", width: "100%" }}>
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">🌳 3D Decision Tree Simulator</h3>
        <p className="text-sm text-slate-600">Adjust the split plane to classify 3D points. <strong>Goal:</strong> Minimize Gini impurity by creating pure nodes.</p>
        <p className="text-xs italic text-slate-500 mt-2">💡 Use "Suggest Best Split" to find the optimal threshold automatically!</p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Split Axis:</label>
          <select className="w-full border rounded px-2 py-1 text-sm" value={axis} onChange={(e) => setAxis(e.target.value as Axis)}>
            <option value="x">X Axis</option>
            <option value="y">Y Axis</option>
            <option value="z">Z Axis</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">Threshold: <span className="inline-block min-w-[40px] text-right font-bold">{threshold.toFixed(1)}</span></label>
          <input className="w-full" type="range" min={-4} max={4} step={0.1} value={threshold} onChange={(e) => setThreshold(parseFloat(e.target.value))} />
        </div>
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">Max Depth:</label>
          <select className="w-full border rounded px-2 py-1 text-sm" value={maxDepth} onChange={(e) => setMaxDepth(parseInt(e.target.value))}>
            <option value={2}>2 Levels</option>
            <option value={3}>3 Levels</option>
            <option value={4}>4 Levels</option>
            <option value={5}>5 Levels</option>
          </select>
        </div>
        <div className="text-center mt-3">
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={suggest}>💡 Suggest Best Split</button>
          <button className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm" onClick={regenerate}>🔄 New Points</button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[280px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">📊 Tree Metrics</h3>
        <div className="my-2">Weighted Gini: <span className="font-semibold text-rose-600">{metrics.weighted.toFixed(4)}</span></div>
        <div className="my-2">Left Node: <span className="font-semibold">{metrics.leftCount}</span> samples | Gini: <span className="font-semibold text-rose-600">{metrics.gLeft.toFixed(4)}</span></div>
        <div className="my-2">Right Node: <span className="font-semibold">{metrics.rightCount}</span> samples | Gini: <span className="font-semibold text-rose-600">{metrics.gRight.toFixed(4)}</span></div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Tree Structure:</strong>
          <pre className="mt-2 text-[0.8em] whitespace-pre-wrap">{metrics.structure}</pre>
        </div>
      </div>

      {/* Scene */}
      <Canvas camera={{ fov: 75, position: [8, 8, 8] }} gl={{ antialias: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />

        <GridAndAxes />
        <PointsCloud points={points} />
        <SplitPlane axis={axis} threshold={threshold} />

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}

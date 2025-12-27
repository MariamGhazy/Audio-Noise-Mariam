import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D KNN Simulator – React (r3f)
 * - Controls: K, distance metric (euclidean/manhattan), data distribution (nonlinear/linear/clustered)
 * - Actions: New Points, Test Point, Show/Hide Decision Boundary
 * - Scene: point cloud, highlighted neighbors, lines to neighbors, optional boundary samples
 * - Metrics: LOOCV training error, final prediction, confidence, neighbor list
 */

// =========================
// Types
// =========================
type Pt = { x: number; y: number; z: number; label: 0 | 1 };
type Neighbor = { index: number; distance: number };

// =========================
// Scene helpers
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
  highlights,
}: {
  points: Pt[];
  highlights: Set<number>;
}) {
  return (
    <group>
      {points.map((p, i) => {
        const highlighted = highlights.has(i);
        const color = highlighted
          ? new THREE.Color(0xf1c40f)
          : p.label === 0
          ? new THREE.Color(0xff4444)
          : new THREE.Color(0x4444ff);
        const scale = highlighted ? 1.3 : 1.0;
        return (
          <mesh key={i} position={[p.x, p.y, p.z]} scale={[scale, scale, scale]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshBasicMaterial color={color} />
          </mesh>
        );
      })}
    </group>
  );
}

function ConnectionLines({
  points,
  testPoint,
  neighbors,
}: {
  points: Pt[];
  testPoint: [number, number, number] | null;
  neighbors: Neighbor[];
}) {
  const segments = useMemo(() => {
    if (!testPoint) return [] as [THREE.Vector3, THREE.Vector3][];
    return neighbors.map((n) => [
      new THREE.Vector3(testPoint[0], testPoint[1], testPoint[2]),
      new THREE.Vector3(points[n.index].x, points[n.index].y, points[n.index].z),
    ]);
  }, [neighbors, points, testPoint]);

  return (
    <group>
      {segments.map((pts, i) => (
        <Line key={i} points={pts} color={"#f1c40f"} lineWidth={1} />
      ))}
    </group>
  );
}

function DecisionBoundaryPoints({
  samples,
}: {
  samples: { x: number; y: number; z: number; prediction: 0 | 1 }[];
}) {
  return (
    <group>
      {samples.map((s, i) => (
        <mesh key={i} position={[s.x, s.y, s.z]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial
            transparent
            opacity={0.3}
            color={s.prediction === 0 ? 0xff8888 : 0x8888ff}
          />
        </mesh>
      ))}
    </group>
  );
}

// =========================
// KNN core
// =========================
function euclidean(a: Pt, b: Pt) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function manhattan(a: Pt, b: Pt) {
  return (
    Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z)
  );
}

function findNeighbors(
  points: Pt[],
  test: { x: number; y: number; z: number },
  k: number,
  metric: "euclidean" | "manhattan",
  excludeIndex: number | null = null
): Neighbor[] {
  const dist = metric === "manhattan" ? manhattan : euclidean;
  const tp: Pt = { ...test, label: 0 } as Pt;
  const arr = points
    .map((p, i) => ({ index: i, distance: dist(tp, p) }))
    .filter((n) => (excludeIndex === null ? true : n.index !== excludeIndex))
    .sort((a, b) => a.distance - b.distance);
  return arr.slice(0, k);
}

function predictKNN(
  points: Pt[],
  test: { x: number; y: number; z: number },
  k: number,
  metric: "euclidean" | "manhattan",
  excludeIndex: number | null = null
) {
  const neigh = findNeighbors(points, test, k, metric, excludeIndex);
  let c0 = 0,
    c1 = 0;
  neigh.forEach((n) => {
    if (points[n.index].label === 0) c0++;
    else c1++;
  });
  const prediction: 0 | 1 = c1 > c0 ? 1 : 0;
  const confidence = Math.max(c0, c1) / Math.max(1, k);
  return { prediction, confidence, neighbors: neigh };
}

// =========================
// Data generation
// =========================
function generatePoints(kind: "linear" | "clustered" | "nonlinear", count = 40): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    let x = 0,
      y = 0,
      z = 0,
      label: 0 | 1 = 0;
    if (kind === "linear") {
      x = (Math.random() - 0.5) * 8;
      y = (Math.random() - 0.5) * 8;
      z = (Math.random() - 0.5) * 8;
      const decisionValue =
        x * 0.5 + y * 0.3 + z * 0.2 + (Math.random() - 0.5) * 1.5;
      label = decisionValue > 0 ? 1 : 0;
    } else if (kind === "clustered") {
      const clusterCenter = Math.random() > 0.5 ? 1 : -1;
      x = (Math.random() - 0.5) * 3 + clusterCenter * 2;
      y = (Math.random() - 0.5) * 3 + clusterCenter * 2;
      z = (Math.random() - 0.5) * 3 + clusterCenter * 2;
      label = clusterCenter > 0 ? 1 : 0;
    } else {
      x = (Math.random() - 0.5) * 8;
      y = (Math.random() - 0.5) * 8;
      z = (Math.random() - 0.5) * 8;
      const decisionValue =
        x * x * 0.3 + y * y * 0.2 + z * z * 0.1 + (Math.random() - 0.5) * 2;
      label = decisionValue > 0 ? 1 : 0;
    }
    pts.push({ x, y, z, label });
  }
  return pts;
}

// =========================
/** Main Component */
// =========================
export default function KNN3DSimulator() {
  // Controls
  const [k, setK] = useState(5);
  const [metric, setMetric] = useState<"euclidean" | "manhattan">("euclidean");
  const [distribution, setDistribution] = useState<
    "nonlinear" | "linear" | "clustered"
  >("nonlinear");

  // Data & viz state
  const [points, setPoints] = useState<Pt[]>(() =>
    generatePoints("nonlinear", 40)
  );
  const [testPoint, setTestPoint] = useState<[number, number, number] | null>(
    null
  );
  const [neighbors, setNeighbors] = useState<Neighbor[]>([]);
  const highlightSet = useMemo(
    () => new Set(neighbors.map((n) => n.index)),
    [neighbors]
  );

  const [boundaryShown, setBoundaryShown] = useState(false);
  const [boundarySamples, setBoundarySamples] = useState<
    { x: number; y: number; z: number; prediction: 0 | 1 }[]
  >([]);

  const [finalPrediction, setFinalPrediction] = useState<string>("-");
  const [confidencePct, setConfidencePct] = useState<string>("-");
  const [neighborsList, setNeighborsList] = useState<string[]>([]);

  // Training error (Leave-One-Out Cross-Validation)
  const trainingError = useMemo(() => {
    if (points.length === 0) return null;
    let correct = 0;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const { prediction } = predictKNN(points, p, k, metric, i);
      if (prediction === p.label) correct++;
    }
    return 1 - correct / points.length;
  }, [points, k, metric]);

  // Actions
  const regenerate = useCallback(() => {
    const pts = generatePoints(distribution, 40);
    setPoints(pts);
    setTestPoint(null);
    setNeighbors([]);
    setNeighborsList([]);
    setFinalPrediction("-");
    setConfidencePct("-");
    setBoundaryShown(false);
    setBoundarySamples([]);
  }, [distribution]);

  const handleTestPoint = useCallback(() => {
    const tp: [number, number, number] = [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 8,
    ];
    const res = predictKNN(
      points,
      { x: tp[0], y: tp[1], z: tp[2] },
      k,
      metric
    );
    setTestPoint(tp);
    setNeighbors(res.neighbors);
    setFinalPrediction(res.prediction === 1 ? "Class 1 (Blue)" : "Class 0 (Red)");
    setConfidencePct((res.confidence * 100).toFixed(1) + "%");

    const neighborText = res.neighbors.map(
      (n, i) =>
        `Neighbor ${i + 1}: Class ${points[n.index].label}, Distance: ${n.distance.toFixed(
          2
        )}`
    );
    setNeighborsList(neighborText);
  }, [points, k, metric]);

  const toggleBoundary = useCallback(() => {
    if (boundaryShown) {
      setBoundaryShown(false);
      setBoundarySamples([]);
      return;
    }
    const gridSize = 15;
    const step = 10 / gridSize;
    const samples: { x: number; y: number; z: number; prediction: 0 | 1 }[] =
      [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        for (let kx = 0; kx < gridSize; kx++) {
          const x = -5 + i * step;
          const y = -5 + j * step;
          const z = -5 + kx * step;
          const res = predictKNN(points, { x, y, z }, k, metric);
          if (res.confidence < 0.7)
            samples.push({ x, y, z, prediction: res.prediction });
        }
      }
    }
    setBoundarySamples(samples);
    setBoundaryShown(true);
  }, [boundaryShown, points, k, metric]);

  // Effect placeholder (not strictly needed)
  useEffect(() => {}, [points, k, metric]);

  return (
    <div
      className="bg-[#f0f2f5] relative overflow-hidden"
      style={{ height: "100vh", width: "100%" }}
    >
      {/* Info card */}
      <div className="absolute top-2 left-2 z-50 max-w-[320px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">
          📊 3D KNN Simulator
        </h3>
        <p className="text-sm text-slate-600">
          K-Nearest Neighbors classifies points based on the majority class of
          their K closest neighbors in feature space.
        </p>
        <p className="text-xs italic text-slate-500 mt-2">
          💡 Adjust K to see how the decision boundary changes and watch the
          nearest neighbors connect!
        </p>
      </div>

      {/* Controls */}
      <div className="absolute bottom-5 left-5 z-50 w-[350px] bg-white/95 backdrop-blur p-4 rounded-lg shadow">
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold">
            Number of Neighbors (K):{" "}
            <span className="font-bold">{k}</span>
          </label>
          <input
            className="w-full"
            type="range"
            min={1}
            max={15}
            step={1}
            value={k}
            onChange={(e) => setK(parseInt(e.target.value))}
          />
        </div>
        <div className="mb-3">
          <label className="block text-slate-700 text-sm font-semibold mb-1">
            Distance Metric:
          </label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={metric}
            onChange={(e) => setMetric(e.target.value as any)}
          >
            <option value="euclidean">Euclidean</option>
            <option value="manhattan">Manhattan</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-slate-700 text-sm font-semibold mb-1">
            Data Distribution:
          </label>
          <select
            className="w-full border rounded px-2 py-1 text-sm"
            value={distribution}
            onChange={(e) => setDistribution(e.target.value as any)}
          >
            <option value="nonlinear">Non-linear</option>
            <option value="linear">Linear</option>
            <option value="clustered">Clustered</option>
          </select>
        </div>
        <div className="text-center">
          <button
            className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm"
            onClick={regenerate}
          >
            🔄 New Points
          </button>
          <button
            className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm"
            onClick={handleTestPoint}
          >
            🧪 Test Point
          </button>
          <button
            className="px-3 py-2 m-1 rounded bg-[#3498db] text-white text-sm"
            onClick={toggleBoundary}
          >
            🌐 {boundaryShown ? "Hide" : "Show"} Decision Boundary
          </button>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="absolute top-5 right-5 z-50 max-w-[300px] max-h-[80vh] overflow-y-auto bg-white/95 backdrop-blur p-4 rounded-lg shadow font-mono text-[0.85em]">
        <h3 className="m-0 mb-3 text-slate-800 text-base font-semibold border-b border-slate-200 pb-2">
          📊 KNN Metrics
        </h3>
        <div className="my-2">
          K Value: <span className="font-semibold text-rose-600">{k}</span>
        </div>
        <div className="my-2">
          Training Error:{" "}
          <span className="font-semibold text-rose-600">
            {trainingError !== null ? `${(trainingError * 100).toFixed(1)}%` : "-"}
          </span>
        </div>
        <div className="my-2">
          Final Prediction:{" "}
          <span className="font-semibold text-rose-600">{finalPrediction}</span>
        </div>
        <div className="my-2">
          Confidence:{" "}
          <span className="font-semibold text-rose-600">{confidencePct}</span>
        </div>
        <div className="my-3 border-t border-dashed border-slate-200 pt-2">
          <strong>Nearest Neighbors:</strong>
          <div className="mt-2 text-[0.8em] space-y-1">
            {neighborsList.length ? (
              neighborsList.map((t, i) => (
                <div key={i} className="neighbor-info bg-emerald-100/40 p-1 rounded">
                  {t}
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
        <PointsCloud points={points} highlights={highlightSet} />
        {testPoint && (
          <ConnectionLines
            points={points}
            testPoint={testPoint}
            neighbors={neighbors}
          />
        )}
        {boundaryShown && <DecisionBoundaryPoints samples={boundarySamples} />}

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
}

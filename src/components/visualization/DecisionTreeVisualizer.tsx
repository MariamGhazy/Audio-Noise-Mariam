/**
 * DecisionTreeClassifier.tsx
 * React + TypeScript interactive Decision Tree demo.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1;

interface Point { x: number; y: number }
interface Data { features: [number, number]; label: Label }
interface Split { feature: 0 | 1; threshold: number; gain: number }
interface Region { xMin: number; xMax: number; yMin: number; yMax: number; prediction: Label }

class TreeNode {
  depth: number
  feature: 0 | 1 | null
  threshold: number
  left: TreeNode | null
  right: TreeNode | null
  prediction: Label | null
  isLeaf: boolean
  constructor(depth = 0) {
    this.depth = depth
    this.feature = null
    this.threshold = 0
    this.left = null
    this.right = null
    this.prediction = null
    this.isLeaf = false
  }
}

class DecisionTreeCore {
  maxDepth: number
  root: TreeNode | null
  isTrained: boolean
  constructor(maxDepth = 5) {
    this.maxDepth = maxDepth
    this.root = null
    this.isTrained = false
  }

  train(classAPoints: Point[], classBPoints: Point[]): boolean {
    if (classAPoints.length === 0 && classBPoints.length === 0) return false
    const data: Data[] = []
    classAPoints.forEach(p => data.push({ features: [p.x, p.y], label: 0 }))
    classBPoints.forEach(p => data.push({ features: [p.x, p.y], label: 1 }))
    this.root = this.buildTree(data, 0)
    this.isTrained = true
    return true
  }

  private buildTree(data: Data[], depth: number): TreeNode {
    const node = new TreeNode(depth)
    if (depth >= this.maxDepth || this.isPure(data)) {
      node.isLeaf = true
      node.prediction = this.majorityClass(data)
      return node
    }

    const bestSplit = this.findBestSplit(data)
    if (!bestSplit) {
      node.isLeaf = true
      node.prediction = this.majorityClass(data)
      return node
    }

    node.feature = bestSplit.feature
    node.threshold = bestSplit.threshold

    const leftData = data.filter(d => d.features[bestSplit.feature] < bestSplit.threshold)
    const rightData = data.filter(d => d.features[bestSplit.feature] >= bestSplit.threshold)

    node.left = this.buildTree(leftData, depth + 1)
    node.right = this.buildTree(rightData, depth + 1)

    return node
  }

  private isPure(data: Data[]): boolean {
    if (data.length === 0) return true
    const first = data[0].label
    return data.every(d => d.label === first)
  }

  private majorityClass(data: Data[]): Label {
    if (data.length === 0) return 0
    let c0 = 0, c1 = 0
    data.forEach(d => (d.label === 0 ? c0++ : c1++))
    return c1 > c0 ? 1 : 0
  }

  private findBestSplit(data: Data[]): Split | null {
    if (data.length === 0) return null
    let bestGain = -1
    let best: Split | null = null

    for (let feature: 0 | 1 = 0; feature < 2; feature = (feature + 1) as 0 | 1) {
      const values = data.map(d => d.features[feature]).sort((a, b) => a - b)
      for (let i = 0; i < values.length - 1; i++) {
        if (values[i] !== values[i + 1]) {
          const thr = (values[i] + values[i + 1]) / 2
          const gain = this.informationGain(data, feature, thr)
          if (gain > bestGain) {
            bestGain = gain
            best = { feature, threshold: thr, gain }
          }
        }
      }
    }
    return best
  }

  private informationGain(data: Data[], feature: 0 | 1, threshold: number): number {
    const parentEntropy = this.entropy(data)
    const left = data.filter(d => d.features[feature] < threshold)
    const right = data.filter(d => d.features[feature] >= threshold)
    if (left.length === 0 || right.length === 0) return 0
    const le = this.entropy(left)
    const re = this.entropy(right)
    const childEntropy = (left.length / data.length) * le + (right.length / data.length) * re
    return parentEntropy - childEntropy
  }

  private entropy(data: Data[]): number {
    if (data.length === 0) return 0
    let c0 = 0, c1 = 0
    data.forEach(d => (d.label === 0 ? c0++ : c1++))
    const p0 = c0 / data.length
    const p1 = c1 / data.length
    let e = 0
    if (p0 > 0) e -= p0 * Math.log2(p0)
    if (p1 > 0) e -= p1 * Math.log2(p1)
    return e
  }

  predict(point: Point): Label {
    if (!this.isTrained || !this.root) return 0
    let node: TreeNode = this.root
    while (!node.isLeaf) {
      const v = (node.feature === 0 ? point.x : point.y)
      node = v < node.threshold ? (node.left as TreeNode) : (node.right as TreeNode)
    }
    return node.prediction as Label
  }

  getDecisionRegions(): Region[] {
    if (!this.isTrained || !this.root) return []
    const regions: Region[] = []
    this.traverse(this.root, 0, 1, 0, 1, regions)
    return regions
  }

  private traverse(node: TreeNode, xMin: number, xMax: number, yMin: number, yMax: number, regions: Region[]): void {
    if (node.isLeaf) {
      regions.push({ xMin, xMax, yMin, yMax, prediction: node.prediction as Label })
      return
    }
    if (node.feature === 0) {
      this.traverse(node.left as TreeNode, xMin, node.threshold, yMin, yMax, regions)
      this.traverse(node.right as TreeNode, node.threshold, xMax, yMin, yMax, regions)
    } else {
      this.traverse(node.left as TreeNode, xMin, xMax, yMin, node.threshold, regions)
      this.traverse(node.right as TreeNode, xMin, xMax, node.threshold, yMax, regions)
    }
  }
}

const width = 600
const height = 400

export default function DecisionTreeVisualizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [maxDepth, setMaxDepth] = useState<number>(5)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)
  const decisionTreeRef = useRef<DecisionTreeCore>(new DecisionTreeCore(maxDepth))

  const toNormalized = useCallback((x: number, y: number): Point => ({ x: x / width, y: y / height }), [])
  const toCanvas = useCallback((x: number, y: number): Point => ({ x: x * width, y: y * height }), [])

  const counts = useMemo(() => ({ a: classAPoints.length, b: classBPoints.length }), [classAPoints.length, classBPoints.length])

  const drawGrid = useCallback((): void => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.strokeStyle = "#e0e0e0"
    ctx.lineWidth = 1
    for (let x = 0; x <= width; x += width / 10) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }
    for (let y = 0; y <= height; y += height / 10) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  }, [])

  const drawDecisionBoundary = useCallback((): void => {
    if (!isTrained) return
    const ctx = ctxRef.current
    if (!ctx) return
    const regions = decisionTreeRef.current.getDecisionRegions()

    regions.forEach(r => {
      ctx.fillStyle = r.prediction === 0 ? "rgba(255,0,0,0.1)" : "rgba(0,0,255,0.1)"
      const tl = toCanvas(r.xMin, r.yMin)
      const br = toCanvas(r.xMax, r.yMax)
      ctx.fillRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y)
      ctx.strokeStyle = "#888"
      ctx.lineWidth = 1
      ctx.strokeRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y)
    })
  }, [isTrained, toCanvas])

  const drawPoints = useCallback((): void => {
    const ctx = ctxRef.current
    if (!ctx) return
    classAPoints.forEach(p => {
      const c = toCanvas(p.x, p.y)
      ctx.fillStyle = "#41ad50ff"
      ctx.beginPath()
      ctx.arc(c.x, c.y, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#000"
      ctx.lineWidth = 1
      ctx.stroke()
    })
    classBPoints.forEach(p => {
      const c = toCanvas(p.x, p.y)
      ctx.fillStyle = "#4582ddff"
      ctx.beginPath()
      ctx.arc(c.x, c.y, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#000"
      ctx.lineWidth = 1
      ctx.stroke()
    })
  }, [classAPoints, classBPoints, toCanvas])

  const draw = useCallback((): void => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    drawGrid()
    drawDecisionBoundary()
    drawPoints()
  }, [drawGrid, drawDecisionBoundary, drawPoints])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = width
    canvas.height = height
    ctxRef.current = canvas.getContext("2d")
    draw()
  }, [draw])

  useEffect(() => { draw() }, [classAPoints, classBPoints, isTrained, draw])

  const calcAccuracy = useCallback((): number => {
    const total = classAPoints.length + classBPoints.length
    if (total === 0) return 0
    let correct = 0
    classAPoints.forEach(p => { if (decisionTreeRef.current.predict(p) === 0) correct++ })
    classBPoints.forEach(p => { if (decisionTreeRef.current.predict(p) === 1) correct++ })
    return (correct / total) * 100
  }, [classAPoints, classBPoints])

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>): void => {
    const rect = (e.target as HTMLCanvasElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const p = toNormalized(x, y)
    if (currentClass === "A") setClassAPoints(prev => [...prev, p])
    else setClassBPoints(prev => [...prev, p])
    setStatus(`Added point to Class ${currentClass}`)
  }, [currentClass, toNormalized])

  const train = useCallback((): void => {
    if (classAPoints.length + classBPoints.length === 0) {
      setStatus("Add some points first!")
      return
    }
    setStatus("Training Decision Tree...")
    decisionTreeRef.current = new DecisionTreeCore(maxDepth)
    const ok = decisionTreeRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) {
      const acc = calcAccuracy()
      setAccuracy(acc)
      setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}%`)
    } else {
      setStatus("Training failed - not enough data")
    }
  }, [classAPoints, classBPoints, maxDepth, calcAccuracy])

  const reset = useCallback((): void => {
    decisionTreeRef.current = new DecisionTreeCore(maxDepth)
    setIsTrained(false)
    setAccuracy(0)
    setStatus("Classifier reset")
  }, [maxDepth])

  const clearPoints = useCallback((): void => {
    setClassAPoints([])
    setClassBPoints([])
    setIsTrained(false)
    setAccuracy(0)
    setStatus("All points cleared")
  }, [])

  useEffect(() => { if (isTrained) train() }, [maxDepth, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1 className="font-bold text-2xl">Decision Tree Visulizer</h1>
        <div className="canvas-container">
          <canvas
            id="treeCanvas"
            ref={canvasRef}
            width={width}
            height={height}
            onClick={handleCanvasClick}
          />
        </div>
        <div className="controls">
          <div className="class-controls">
            <button
              id="classA"
            
              className={`class-btn ${currentClass === "A" ? "active" : ""} style-btn`}
              onClick={() => { setCurrentClass("A"); setStatus("Adding points to Class A (Red)") }}
            >
              Class A (Red)
            </button>
            <button
              id="classB"
              className={`class-btn ${currentClass === "B" ? "active" : ""} style-btn`}
              onClick={() => { setCurrentClass("B"); setStatus("Adding points to Class B (Blue)") }}
            >
              Class B (Blue)
            </button>
          </div>
          <div className="slider-control">
            <div className="slider-label">
              <span>Max Depth:</span>

            <input
              type="range"
              id="depthSlider"
              min={1}
              max={10}
              step={1}
              value={maxDepth}
              onChange={(e) => setMaxDepth(parseInt(e.target.value, 10))}
            />
              <span id="depthValue">{maxDepth}</span>
            </div>
          </div>
          <div className="button-group">

          <button id="trainBtn" onClick={train} className="style-btn">Train Classifier</button>
          <button id="resetBtn" onClick={reset} className="px-4 py-2 bg-gray-200 text-black rounded-md">Reset</button>
          <button id="clearBtn" onClick={clearPoints} className="px-4 py-2 bg-gray-200 text-black rounded-md">Clear Points</button>
          </div>
        </div>
        <div className="info">
          <div>
            <strong>Status:</strong> <span id="status">{status}</span>
          </div>
          <div className="stats">
            <div className="stat">Accuracy: <span id="accuracy">{accuracy.toFixed(1)}%</span></div>
            <div className="stat">Class A: <span id="classACount">{counts.a}</span> points</div>
            <div className="stat">Class B: <span id="classBCount">{counts.b}</span> points</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = { page: { fontFamily: "Arial, sans-serif", margin: 0, padding: 20, backgroundColor: "#f0f0f0" } } as const

const css = `
.container { max-width: 800px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }

h1 { text-align: center; color: #333; }

.canvas-container { position: relative; width: 600px; height: 400px; margin: 20px auto; border: 2px solid #333; background-color: #fff; }

canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: crosshair; }

.controls { text-align: center; margin: 20px 0; }

.style-btn { padding: 10px 20px; margin: 0 10px; font-size: 16px; border: none; border-radius: 5px; cursor: pointer; background-color: #f47434; color: white; }
.style-btn:hover { background-color: #f47434; }
.style-btn:disabled { background-color: #cccccc; cursor: not-allowed; }

.class-controls { margin: 15px 0; }
.class-btn { padding: 8px 15px; margin: 0 5px; }
#classA { background-color: #41ad50ff; }
#classB { background-color: #4582ddff; }
.button-group {display: flex; justify-content: space-around; align-items: center; margin-bottom: 5px; }
.class-btn.active { transform: scale(1.1); box-shadow: 0 0 5px rgba(0,0,0,0.3); }

.slider-control { margin: 15px 0; }
.slider-label { display: flex; justify-content: space-around; align-items: center; margin-bottom: 5px; }
input[type="range"] { width: 200px; margin: 0 10px; }

.info { text-align: center; margin: 15px 0; padding: 10px; background-color: #f474341a; border-radius: 5px; }
.stats { display: flex; justify-content: space-around; margin-top: 10px; }
.stat { padding: 5px 10px; background-color: #f474341a; border-radius: 3px; }
`;

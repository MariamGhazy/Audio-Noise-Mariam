/**
 * KNearestNeighbors.tsx
 * React + TypeScript component. Click to add points, choose class, tune K,
 * train a KNN classifier, and visualize decision regions. Styled per your CSS.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1
interface Point { x: number; y: number }

class KNNClassifier {
  k: number
  training: { point: Point; label: Label }[]
  isTrained: boolean
  constructor(k = 5) {
    this.k = k
    this.training = []
    this.isTrained = false
  }
  train(classAPoints: Point[], classBPoints: Point[]): boolean {
    if (classAPoints.length === 0 && classBPoints.length === 0) return false
    this.training = []
    classAPoints.forEach(p => this.training.push({ point: p, label: 0 }))
    classBPoints.forEach(p => this.training.push({ point: p, label: 1 }))
    this.isTrained = true
    return true
  }
  private dist(a: Point, b: Point): number {
    const dx = a.x - b.x
    const dy = a.y - b.y
    return Math.hypot(dx, dy)
  }
  predictProb(p: Point): number {
    if (!this.isTrained || this.training.length === 0) return 0
    const dists = this.training
      .map(t => ({ d: this.dist(p, t.point), label: t.label }))
      .sort((a, b) => a.d - b.d)
    const k = Math.max(1, Math.min(this.k, dists.length))
    let sum = 0
    for (let i = 0; i < k; i++) sum += dists[i].label
    return sum / k
  }
}

const width = 600
const height = 400
const colorA = "#41ad50" // green
const colorB = "#4582dd" // blue

export default function KNNVisualizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [k, setK] = useState<number>(5)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)
  const knnRef = useRef<KNNClassifier>(new KNNClassifier(k))

  const toNorm = useCallback((x: number, y: number): Point => ({ x: x / width, y: y / height }), [])
  const toCanvas = useCallback((x: number, y: number): Point => ({ x: x * width, y: y * height }), [])

  const counts = useMemo(() => ({ a: classAPoints.length, b: classBPoints.length }), [classAPoints.length, classBPoints.length])

  const drawGrid = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.strokeStyle = '#e0e0e0'
    ctx.lineWidth = 1
    for (let x = 0; x <= width; x += width / 10) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke() }
    for (let y = 0; y <= height; y += height / 10) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke() }
  }, [])

  const drawRegions = useCallback(() => {
    if (!isTrained) return
    const ctx = ctxRef.current
    if (!ctx) return
    const step = 0.02
    for (let x = 0; x <= 1; x += step) {
      for (let y = 0; y <= 1; y += step) {
        const prob = knnRef.current.predictProb({ x, y })
        ctx.fillStyle = prob >= 0.5 ? 'rgba(69,130,221,0.12)' : 'rgba(65,173,80,0.12)'
        const tl = toCanvas(x, y)
        const br = toCanvas(x + step, y + step)
        ctx.fillRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y)
      }
    }
  }, [isTrained, toCanvas])

  const drawPoints = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    classAPoints.forEach(p => { const c = toCanvas(p.x, p.y); ctx.fillStyle = colorA; ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke() })
    classBPoints.forEach(p => { const c = toCanvas(p.x, p.y); ctx.fillStyle = colorB; ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke() })
  }, [classAPoints, classBPoints, toCanvas])

  const draw = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    drawGrid(); drawRegions(); drawPoints()
  }, [drawGrid, drawRegions, drawPoints])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = width
    canvas.height = height
    ctxRef.current = canvas.getContext('2d')
    draw()
  }, [draw])

  useEffect(() => { draw() }, [classAPoints, classBPoints, isTrained, draw])

  const calcAccuracy = useCallback((): number => {
    const total = classAPoints.length + classBPoints.length
    if (total === 0) return 0
    let correct = 0
    classAPoints.forEach(p => { if (knnRef.current.predictProb(p) < 0.5) correct++ })
    classBPoints.forEach(p => { if (knnRef.current.predictProb(p) >= 0.5) correct++ })
    return (correct / total) * 100
  }, [classAPoints, classBPoints])

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = (e.target as HTMLCanvasElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const p = toNorm(x, y)
    if (currentClass === 'A') setClassAPoints(prev => [...prev, p])
    else setClassBPoints(prev => [...prev, p])
    setStatus(`Added point to Class ${currentClass}`)
    if (isTrained) train()
  }, [currentClass, toNorm, isTrained])

  const train = useCallback(() => {
    if (classAPoints.length + classBPoints.length === 0) { setStatus('Add some points first!'); return }
    setStatus('Training KNN...')
    knnRef.current = new KNNClassifier(k)
    const ok = knnRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) { const acc = calcAccuracy(); setAccuracy(acc); setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}% (k=${k})`) }
    else setStatus('Training failed - not enough data')
  }, [classAPoints, classBPoints, k, calcAccuracy])

  const reset = useCallback(() => {
    knnRef.current = new KNNClassifier(k)
    setIsTrained(false); setAccuracy(0); setStatus('Classifier reset')
  }, [k])

  const clearPoints = useCallback(() => {
    setClassAPoints([]); setClassBPoints([]); setIsTrained(false); setAccuracy(0); setStatus('All points cleared')
  }, [])

  useEffect(() => { if (isTrained) train() }, [k, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1 className="font-bold text-2xl">K-Nearest Neighbors Visualizer</h1>
        <div className="canvas-container">
          <canvas id="knnCanvas" ref={canvasRef} width={width} height={height} onClick={handleCanvasClick} />
        </div>

        <div className="controls">
          <div className="class-controls">
            <div className="button-group">
              <button id="classA" className={`class-btn ${currentClass === 'A' ? 'active' : ''}`} onClick={() => { setCurrentClass('A'); setStatus('Adding points to Class A') }}>Class A</button>
              <button id="classB" className={`class-btn ${currentClass === 'B' ? 'active' : ''}`} onClick={() => { setCurrentClass('B'); setStatus('Adding points to Class B') }}>Class B</button>
            </div>
          </div>

          <div className="slider-control">
            <div className="slider-label">
              <span>K (Neighbors):</span>
              <span id="kValue">{k}</span>
            </div>
            <input type="range" id="kSlider" min={1} max={99} step={2} value={k} onChange={(e) => setK(parseInt(e.target.value, 10))} />
          </div>

          <div className="button-group">
            <button className="style-btn" onClick={train}>Train Classifier</button>
            <button className="style-btn" onClick={reset}>Reset</button>
            <button className="style-btn" onClick={clearPoints}>Clear Points</button>
          </div>
        </div>

        <div className="info">
          <div><strong>Status:</strong> <span id="status">{status}</span></div>
          <div className="stats">
            <div className="stat">Accuracy: <span id="accuracy">{accuracy.toFixed(1)}%</span></div>
            <div className="stat">Class A: <span id="classACount">{counts.a}</span></div>
            <div className="stat">Class B: <span id="classBCount">{counts.b}</span></div>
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

/**
 * LinearGradientBoosting.tsx
 * React + TypeScript component. Click to add points, choose class, tune
 * number of estimators and learning rate, then train a linear gradient boosting
 * classifier. Draws decision regions and boundary. Styled per your CSS.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1
interface Point { x: number; y: number }

interface Weights { w0: number; w1: number; w2: number }

class LinearWeakLearner {
  weights: Weights
  isTrained: boolean
  constructor() {
    this.weights = { w0: 0, w1: 0, w2: 0 }
    this.isTrained = false
  }

  train(X: [number, number][], residuals: number[]): boolean {
    const n = X.length
    if (n === 0) return false

    const lr = 0.01
    const epochs = 100
    this.weights = { w0: 0, w1: 0, w2: 0 }

    for (let epoch = 0; epoch < epochs; epoch++) {
      let totalErr = 0
      for (let i = 0; i < n; i++) {
        const pred = this.weights.w0 + this.weights.w1 * X[i][0] + this.weights.w2 * X[i][1]
        const err = pred - residuals[i]
        this.weights.w0 -= lr * err
        this.weights.w1 -= lr * err * X[i][0]
        this.weights.w2 -= lr * err * X[i][1]
        totalErr += Math.abs(err)
      }
      if (totalErr / n < 0.01) break
    }

    this.isTrained = true
    return true
  }

  predict(p: Point): number {
    if (!this.isTrained) return 0
    return this.weights.w0 + this.weights.w1 * p.x + this.weights.w2 * p.y
  }
}

class LinearGradientBoostingCore {
  nEstimators: number
  learningRate: number
  learners: LinearWeakLearner[]
  isTrained: boolean
  final: Weights
  init: number

  constructor(nEstimators = 50, learningRate = 0.1) {
    this.nEstimators = nEstimators
    this.learningRate = learningRate
    this.learners = []
    this.isTrained = false
    this.final = { w0: 0, w1: 0, w2: 0 }
    this.init = 0
  }

  train(classAPoints: Point[], classBPoints: Point[]): boolean {
    if (classAPoints.length === 0 && classBPoints.length === 0) return false

    const X: [number, number][] = []
    const y: number[] = []
    classAPoints.forEach(p => { X.push([p.x, p.y]); y.push(0) })
    classBPoints.forEach(p => { X.push([p.x, p.y]); y.push(1) })

    const n = X.length
    const nB = y.filter(v => v === 1).length
    const nA = n - nB

    this.init = Math.log((nB + 1) / (nA + 1))
    let F: number[] = new Array(n).fill(this.init)

    this.learners = []
    this.final = { w0: this.init, w1: 0, w2: 0 }

    for (let t = 0; t < this.nEstimators; t++) {
      const residuals: number[] = new Array(n)
      for (let i = 0; i < n; i++) {
        const p = 1 / (1 + Math.exp(-F[i]))
        residuals[i] = y[i] - p
      }

      const lw = new LinearWeakLearner()
      const ok = lw.train(X, residuals)
      if (!ok) break

      this.learners.push(lw)
      this.final.w0 += this.learningRate * lw.weights.w0
      this.final.w1 += this.learningRate * lw.weights.w1
      this.final.w2 += this.learningRate * lw.weights.w2

      for (let i = 0; i < n; i++) {
        F[i] += this.learningRate * lw.predict({ x: X[i][0], y: X[i][1] })
      }
    }

    this.isTrained = this.learners.length > 0
    return this.isTrained
  }

  predictProb(p: Point): number {
    if (!this.isTrained) return 0
    const s = this.final.w0 + this.final.w1 * p.x + this.final.w2 * p.y
    return 1 / (1 + Math.exp(-s))
  }

  decisionBoundary(): { x1: number; y1: number; x2: number; y2: number } | null {
    if (!this.isTrained) return null
    const { w0, w1, w2 } = this.final
    if (Math.abs(w2) < 1e-12) return null
    const x1 = 0
    const y1 = (-w0 - w1 * x1) / w2
    const x2 = 1
    const y2 = (-w0 - w1 * x2) / w2
    return { x1, y1, x2, y2 }
  }
}

const width = 600
const height = 400
const colorA = "#41ad50"
const colorB = "#4582dd"

export default function GradientBoostingVisualizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [estimators, setEstimators] = useState<number>(50)
  const [eta, setEta] = useState<number>(0.1)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)

  const modelRef = useRef<LinearGradientBoostingCore>(new LinearGradientBoostingCore(estimators, eta))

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
        const prob = modelRef.current.predictProb({ x, y })
        ctx.fillStyle = prob >= 0.5 ? 'rgba(69,130,221,0.12)' : 'rgba(65,173,80,0.12)'
        const tl = toCanvas(x, y)
        const br = toCanvas(x + step, y + step)
        ctx.fillRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y)
      }
    }
  }, [isTrained, toCanvas])

  const drawBoundary = useCallback(() => {
    if (!isTrained) return
    const ctx = ctxRef.current
    if (!ctx) return
    const bd = modelRef.current.decisionBoundary()
    if (!bd) return
    const p1 = toCanvas(bd.x1, bd.y1)
    const p2 = toCanvas(bd.x2, bd.y2)
    ctx.strokeStyle = '#00ff00'
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke()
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
    drawGrid(); drawRegions(); drawBoundary(); drawPoints()
  }, [drawGrid, drawRegions, drawBoundary, drawPoints])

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
    classAPoints.forEach(p => { if (modelRef.current.predictProb(p) < 0.5) correct++ })
    classBPoints.forEach(p => { if (modelRef.current.predictProb(p) >= 0.5) correct++ })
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
  }, [currentClass, toNorm])

  const train = useCallback(() => {
    if (classAPoints.length + classBPoints.length === 0) { setStatus('Add some points first!'); return }
    setStatus('Training Linear Gradient Boosting...')
    modelRef.current = new LinearGradientBoostingCore(estimators, eta)
    const ok = modelRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) { const acc = calcAccuracy(); setAccuracy(acc); setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}% (${modelRef.current.learners.length} learners)`) }
    else setStatus('Training failed - not enough data')
  }, [classAPoints, classBPoints, estimators, eta, calcAccuracy])

  const reset = useCallback(() => {
    modelRef.current = new LinearGradientBoostingCore(estimators, eta)
    setIsTrained(false); setAccuracy(0); setStatus('Classifier reset')
  }, [estimators, eta])

  const clearPoints = useCallback(() => {
    setClassAPoints([]); setClassBPoints([]); setIsTrained(false); setAccuracy(0); setStatus('All points cleared')
  }, [])

  useEffect(() => { if (isTrained) train() }, [estimators, eta, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1 className="font-bold text-2xl">Gradient Boosting Visualizer</h1>
        <div className="canvas-container">
          <canvas id="lgbCanvas" ref={canvasRef} width={width} height={height} onClick={handleCanvasClick} />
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
              <span>Number of Estimators:</span>
              <span id="estimatorsValue">{estimators}</span>
            </div>
            <input type="range" id="estimatorsSlider" min={10} max={200} step={10} value={estimators} onChange={(e) => setEstimators(parseInt(e.target.value, 10))} />
          </div>

          <div className="slider-control">
            <div className="slider-label">
              <span>Learning Rate:</span>
              <span id="learningRateValue">{eta.toFixed(2)}</span>
            </div>
            <input type="range" id="learningRateSlider" min={0.01} max={0.5} step={0.01} value={eta} onChange={(e) => setEta(parseFloat(e.target.value))} />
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

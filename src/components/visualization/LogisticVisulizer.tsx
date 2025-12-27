/**
 * LogisticRegression.tsx
 * React + TypeScript interactive logistic regression demo.
 * Click to add points, choose class, tune learning rate and epochs,
 * train a linear logistic model, and visualize regions and boundary.
 * Uses your CSS classes: .style-btn, .button-group, #classA/#classB, etc.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1
interface Point { x: number; y: number }

interface Weights { w0: number; w1: number; w2: number }

class LogisticCore {
  lr: number
  epochs: number
  lambda: number
  w: Weights
  isTrained: boolean

  constructor(lr = 0.05, epochs = 800, lambda = 0.0) {
    this.lr = lr
    this.epochs = epochs
    this.lambda = lambda
    this.w = { w0: 0, w1: 0, w2: 0 }
    this.isTrained = false
  }

  private sigmoid(z: number): number { return 1 / (1 + Math.exp(-z)) }

  train(classA: Point[], classB: Point[]): boolean {
    if (classA.length === 0 && classB.length === 0) return false

    const X: [number, number, number][] = []
    const y: number[] = []
    classA.forEach(p => { X.push([1, p.x, p.y]); y.push(0) })
    classB.forEach(p => { X.push([1, p.x, p.y]); y.push(1) })

    const n = X.length
    let w = { ...this.w }

    for (let epoch = 0; epoch < this.epochs; epoch++) {
      let g0 = 0, g1 = 0, g2 = 0
      let loss = 0
      for (let i = 0; i < n; i++) {
        const z = w.w0 * X[i][0] + w.w1 * X[i][1] + w.w2 * X[i][2]
        const p = this.sigmoid(z)
        const err = p - y[i]
        g0 += err * X[i][0]
        g1 += err * X[i][1]
        g2 += err * X[i][2]
        loss += -(y[i] * Math.log(p + 1e-12) + (1 - y[i]) * Math.log(1 - p + 1e-12))
      }
      // L2 regularization on w1, w2 only (do not regularize bias)
      g1 += this.lambda * w.w1
      g2 += this.lambda * w.w2

      w.w0 -= this.lr * (g0 / n)
      w.w1 -= this.lr * (g1 / n)
      w.w2 -= this.lr * (g2 / n)

      if ((loss / n) < 0.01) break
    }

    this.w = w
    this.isTrained = true
    return true
  }

  predictProb(p: Point): number {
    if (!this.isTrained) return 0
    const z = this.w.w0 + this.w.w1 * p.x + this.w.w2 * p.y
    return 1 / (1 + Math.exp(-z))
  }

  decisionBoundary(): { x1: number; y1: number; x2: number; y2: number } | null {
    if (!this.isTrained) return null
    const { w0, w1, w2 } = this.w
    if (Math.abs(w2) < 1e-10) return null
    const x1 = 0
    const y1 = (-w0 - w1 * x1) / w2
    const x2 = 1
    const y2 = (-w0 - w1 * x2) / w2
    return { x1, y1, x2, y2 }
  }
}

const width = 600
const height = 400
const colorA = "#41ad50" // green
const colorB = "#4582dd" // blue

export default function LogisticVisulizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [lr, setLr] = useState<number>(0.05)
  const [epochs, setEpochs] = useState<number>(800)
  const [lambda, setLambda] = useState<number>(0.0)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)

  const modelRef = useRef<LogisticCore>(new LogisticCore(lr, epochs, lambda))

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
    setStatus('Training Logistic Regression...')
    modelRef.current = new LogisticCore(lr, epochs, lambda)
    const ok = modelRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) { const acc = calcAccuracy(); setAccuracy(acc); setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}%`) }
    else setStatus('Training failed - not enough data')
  }, [classAPoints, classBPoints, lr, epochs, lambda, calcAccuracy])

  const reset = useCallback(() => {
    modelRef.current = new LogisticCore(lr, epochs, lambda)
    setIsTrained(false); setAccuracy(0); setStatus('Classifier reset')
  }, [lr, epochs, lambda])

  const clearPoints = useCallback(() => {
    setClassAPoints([]); setClassBPoints([]); setIsTrained(false); setAccuracy(0); setStatus('All points cleared')
  }, [])

  useEffect(() => { if (isTrained) train() }, [lr, epochs, lambda, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1 className="font-bold text-2xl">Logistic Regression Visualizer</h1>
        <div className="canvas-container">
          <canvas id="logregCanvas" ref={canvasRef} width={width} height={height} onClick={handleCanvasClick} />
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
              <span>Learning Rate:</span>
              <span id="lrValue">{lr.toFixed(3)}</span>
            </div>
            <input type="range" id="lrSlider" min={0.001} max={0.5} step={0.001} value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} />
          </div>

          <div className="slider-control">
            <div className="slider-label">
              <span>Epochs:</span>
              <span id="epochsValue">{epochs}</span>
            </div>
            <input type="range" id="epochsSlider" min={50} max={3000} step={50} value={epochs} onChange={(e) => setEpochs(parseInt(e.target.value, 10))} />
          </div>

          <div className="slider-control">
            <div className="slider-label">
              <span>L2 λ:</span>
              <span id="lambdaValue">{lambda.toFixed(2)}</span>
            </div>
            <input type="range" id="lambdaSlider" min={0.0} max={2.0} step={0.05} value={lambda} onChange={(e) => setLambda(parseFloat(e.target.value))} />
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

canvas { position: absolute; top: 0, left: 0; width: 100%; height: 100%; cursor: crosshair; }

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

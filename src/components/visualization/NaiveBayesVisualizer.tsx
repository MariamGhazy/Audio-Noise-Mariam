/**
 * NaiveBayesClassifier.tsx
 * React + TypeScript component. Click to add points, toggle class, tune smoothing (α),
 * train a Gaussian Naive Bayes with shared variances (linear boundary), and visualize
 * regions, boundary, and class means. Styled to match your provided CSS.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1
interface Point { x: number; y: number }

interface Mean { x: number; y: number }
interface Variance { x: number; y: number }

class NaiveBayesCore {
  alpha: number
  means: { A: Mean; B: Mean }
  variances: { A: Variance; B: Variance }
  shared: Variance
  priors: { A: number; B: number }
  isTrained: boolean

  constructor(alpha = 1.0) {
    this.alpha = alpha
    this.means = { A: { x: 0, y: 0 }, B: { x: 0, y: 0 } }
    this.variances = { A: { x: 0, y: 0 }, B: { x: 0, y: 0 } }
    this.shared = { x: 0, y: 0 }
    this.priors = { A: 0.5, B: 0.5 }
    this.isTrained = false
  }

  private calcMean(points: Point[]): Mean {
    const s = points.reduce((a, p) => ({ x: a.x + p.x, y: a.y + p.y }), { x: 0, y: 0 })
    return { x: s.x / points.length, y: s.y / points.length }
  }

  private calcVar(points: Point[], m: Mean): Variance {
    if (points.length <= 1) return { x: this.alpha, y: this.alpha }
    let sx = 0, sy = 0
    for (const p of points) { sx += (p.x - m.x) ** 2; sy += (p.y - m.y) ** 2 }
    const vx = sx / (points.length - 1)
    const vy = sy / (points.length - 1)
    // Use alpha as a variance floor like original HTML
    return { x: Math.max(vx, this.alpha), y: Math.max(vy, this.alpha) }
  }

  train(classA: Point[], classB: Point[]): boolean {
    if (classA.length === 0 || classB.length === 0) return false
    const nA = classA.length, nB = classB.length, n = nA + nB
    this.priors = { A: nA / n, B: nB / n }

    this.means.A = this.calcMean(classA)
    this.means.B = this.calcMean(classB)

    const varA = this.calcVar(classA, this.means.A)
    const varB = this.calcVar(classB, this.means.B)

    // Pooled shared variance for linear boundary
    this.shared = {
      x: ((nA - 1) * varA.x + (nB - 1) * varB.x) / Math.max(n - 2, 1),
      y: ((nA - 1) * varA.y + (nB - 1) * varB.y) / Math.max(n - 2, 1)
    }
    this.shared.x = Math.max(this.shared.x, this.alpha)
    this.shared.y = Math.max(this.shared.y, this.alpha)

    this.variances.A = { ...this.shared }
    this.variances.B = { ...this.shared }

    this.isTrained = true
    return true
  }

  private gaussian(x: number, m: number, v: number): number {
    const c = 1 / Math.sqrt(2 * Math.PI * v)
    return c * Math.exp(-((x - m) ** 2) / (2 * v))
  }

  predictProb(p: Point): number {
    if (!this.isTrained) return 0
    const la = this.gaussian(p.x, this.means.A.x, this.variances.A.x) * this.gaussian(p.y, this.means.A.y, this.variances.A.y) * this.priors.A
    const lb = this.gaussian(p.x, this.means.B.x, this.variances.B.x) * this.gaussian(p.y, this.means.B.y, this.variances.B.y) * this.priors.B
    const s = la + lb
    if (s === 0) return 0.5
    return lb / s
  }

  decisionBoundary(): { x1: number; y1: number; x2: number; y2: number } | null {
    if (!this.isTrained) return null
    const mA = this.means.A, mB = this.means.B, v = this.shared
    if (Math.abs(v.y) < 1e-12) return null
    const w1 = (mB.x - mA.x) / v.x
    const w2 = (mB.y - mA.y) / v.y
    const w0 = -0.5 * ((mB.x ** 2 - mA.x ** 2) / v.x + (mB.y ** 2 - mA.y ** 2) / v.y) + Math.log(this.priors.B / this.priors.A)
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

export default function NaiveBayesVisualizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [alpha, setAlpha] = useState<number>(1.0)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)
  const nbRef = useRef<NaiveBayesCore>(new NaiveBayesCore(alpha))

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
        const prob = nbRef.current.predictProb({ x, y })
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
    const bd = nbRef.current.decisionBoundary()
    if (!bd) return
    const p1 = toCanvas(bd.x1, bd.y1)
    const p2 = toCanvas(bd.x2, bd.y2)
    ctx.strokeStyle = '#00ff00'
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke()
  }, [isTrained, toCanvas])

  const drawMeans = useCallback(() => {
    if (!isTrained) return
    const ctx = ctxRef.current
    if (!ctx) return
    const m = nbRef.current.means
    const a = toCanvas(m.A.x, m.A.y)
    const b = toCanvas(m.B.x, m.B.y)
    ctx.fillStyle = colorA; ctx.beginPath(); ctx.arc(a.x, a.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke()
    ctx.fillStyle = colorB; ctx.beginPath(); ctx.arc(b.x, b.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.stroke()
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
    drawGrid(); drawRegions(); drawBoundary(); drawPoints(); drawMeans()
  }, [drawGrid, drawRegions, drawBoundary, drawPoints, drawMeans])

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
    classAPoints.forEach(p => { if (nbRef.current.predictProb(p) < 0.5) correct++ })
    classBPoints.forEach(p => { if (nbRef.current.predictProb(p) >= 0.5) correct++ })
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
    if (classAPoints.length === 0 || classBPoints.length === 0) { setStatus('Need points in both classes to train'); return }
    setStatus('Training Naive Bayes...')
    nbRef.current = new NaiveBayesCore(alpha)
    const ok = nbRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) { const acc = calcAccuracy(); setAccuracy(acc); setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}%`) }
    else setStatus('Training failed - check your data')
  }, [classAPoints, classBPoints, alpha, calcAccuracy])

  const reset = useCallback(() => {
    nbRef.current = new NaiveBayesCore(alpha)
    setIsTrained(false); setAccuracy(0); setStatus('Classifier reset')
  }, [alpha])

  const clearPoints = useCallback(() => {
    setClassAPoints([]); setClassBPoints([]); setIsTrained(false); setAccuracy(0); setStatus('All points cleared')
  }, [])

  useEffect(() => { if (isTrained) train() }, [alpha, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1  className="font-bold text-2xl">Naive Bayes Visualizer</h1>
        <div className="canvas-container">
          <canvas id="bayesCanvas" ref={canvasRef} width={width} height={height} onClick={handleCanvasClick} />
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
              <span>Smoothing (α):</span>
              <span id="smoothingValue">{alpha.toFixed(1)}</span>
            </div>
            <input type="range" id="smoothingSlider" min={0.1} max={5.0} step={0.1} value={alpha} onChange={(e) => setAlpha(parseFloat(e.target.value))} />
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
input[type=\"range\"] { width: 200px; margin: 0 10px; }

.info { text-align: center; margin: 15px 0; padding: 10px; background-color: #f474341a; border-radius: 5px; }
.stats { display: flex; justify-content: space-around; margin-top: 10px; }
.stat { padding: 5px 10px; background-color: #f474341a; border-radius: 3px; }
`;

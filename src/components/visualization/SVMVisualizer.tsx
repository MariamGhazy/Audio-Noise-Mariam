/**
 * SupportVectorMachine.tsx
 * React + TypeScript component. Click to add points, toggle class, tune C,
 * train a linear SVM via hinge-loss gradient descent, and visualize boundary, margins, and support vectors.
 * Styled to match the provided CSS (.style-btn, #classA/#classB, .button-group, slider-label spacing, colors).
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Label = 0 | 1;

interface Point { x: number; y: number }

interface Weights { w0: number; w1: number; w2: number }

class SVMClassifier {
  C: number
  weights: Weights
  supportVectors: { point: Point; cls: Label }[]
  isTrained: boolean

  constructor(C = 1.0) {
    this.C = C
    this.weights = { w0: 0, w1: 0, w2: 0 }
    this.supportVectors = []
    this.isTrained = false
  }

  train(classAPoints: Point[], classBPoints: Point[]): boolean {
    if (classAPoints.length === 0 && classBPoints.length === 0) return false

    const X: [number, number, number][] = []
    const y: number[] = []

    classAPoints.forEach(p => { X.push([1, p.x, p.y]); y.push(-1) })
    classBPoints.forEach(p => { X.push([1, p.x, p.y]); y.push(1) })

    const n = X.length
    let w: Weights = { w0: 0, w1: 0, w2: 0 }

    const epochs = 800
    const baseLR = 0.02

    for (let epoch = 0; epoch < epochs; epoch++) {
      let accumLoss = 0
      const lr = baseLR / (1 + 0.001 * epoch)
      for (let i = 0; i < n; i++) {
        const score = w.w0 * X[i][0] + w.w1 * X[i][1] + w.w2 * X[i][2]
        const margin = y[i] * score
        const loss = Math.max(0, 1 - margin)

        if (loss > 0) {
          const g0 = -y[i] * X[i][0] + (this.C * w.w0) / n
          const g1 = -y[i] * X[i][1] + (this.C * w.w1) / n
          const g2 = -y[i] * X[i][2] + (this.C * w.w2) / n
          w = { w0: w.w0 - lr * g0, w1: w.w1 - lr * g1, w2: w.w2 - lr * g2 }
        } else {
          w = { w0: w.w0 - lr * (this.C * w.w0) / n, w1: w.w1 - lr * (this.C * w.w1) / n, w2: w.w2 - lr * (this.C * w.w2) / n }
        }
        accumLoss += loss
      }
      if (accumLoss / n < 0.005) break
    }

    this.weights = w

    // Support vectors: points within ~1.5 of the margin band
    this.supportVectors = []
    for (let i = 0; i < n; i++) {
      const marginAbs = Math.abs(w.w0 + w.w1 * X[i][1] + w.w2 * X[i][2])
      if (marginAbs < 1.5) {
        this.supportVectors.push({ point: { x: X[i][1], y: X[i][2] }, cls: y[i] > 0 ? 1 : 0 })
      }
    }

    this.isTrained = true
    return true
  }

  predictProb(p: Point): number {
    if (!this.isTrained) return 0
    const s = this.weights.w0 + this.weights.w1 * p.x + this.weights.w2 * p.y
    return 1 / (1 + Math.exp(-s))
  }

  decisionBoundary(): { x1: number; y1: number; x2: number; y2: number } | null {
    if (!this.isTrained) return null
    const { w0, w1, w2 } = this.weights
    if (Math.abs(w2) < 1e-10) return null
    const x1 = 0
    const y1 = (-w0 - w1 * x1) / w2
    const x2 = 1
    const y2 = (-w0 - w1 * x2) / w2
    return { x1, y1, x2, y2 }
  }

  marginBoundaries(): { upper1: Point; upper2: Point; lower1: Point; lower2: Point } | null {
    if (!this.isTrained) return null
    const { w0, w1, w2 } = this.weights
    if (Math.abs(w2) < 1e-10) return null
    const norm = Math.hypot(w1, w2)
    if (norm < 1e-10) return null
    const m = 1 / norm
    const bd = this.decisionBoundary()
    if (!bd) return null

    const dx = bd.x2 - bd.x1
    const dy = bd.y2 - bd.y1
    const L = Math.hypot(dx, dy)
    if (L < 1e-10) return null
    const px = -dy / L
    const py = dx / L

    return {
      upper1: { x: bd.x1 + px * m, y: bd.y1 + py * m },
      upper2: { x: bd.x2 + px * m, y: bd.y2 + py * m },
      lower1: { x: bd.x1 - px * m, y: bd.y1 - py * m },
      lower2: { x: bd.x2 - px * m, y: bd.y2 - py * m }
    }
  }
}

const width = 600
const height = 400
const colorA = "#41ad50" // Class A
const colorB = "#4582dd" // Class B

export default function SVMVisualizer(): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)

  const [classAPoints, setClassAPoints] = useState<Point[]>([])
  const [classBPoints, setClassBPoints] = useState<Point[]>([])
  const [currentClass, setCurrentClass] = useState<"A" | "B">("A")
  const [C, setC] = useState<number>(1.0)
  const [isTrained, setIsTrained] = useState<boolean>(false)
  const [status, setStatus] = useState<string>("Ready to add points")
  const [accuracy, setAccuracy] = useState<number>(0)
  const svmRef = useRef<SVMClassifier>(new SVMClassifier(C))

  const toNormalized = useCallback((x: number, y: number): Point => ({ x: x / width, y: y / height }), [])
  const toCanvas = useCallback((x: number, y: number): Point => ({ x: x * width, y: y * height }), [])

  const counts = useMemo(() => ({ a: classAPoints.length, b: classBPoints.length }), [classAPoints.length, classBPoints.length])

  const drawGrid = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.strokeStyle = '#e0e0e0'
    ctx.lineWidth = 1
    for (let x = 0; x <= width; x += width / 10) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke()
    }
    for (let y = 0; y <= height; y += height / 10) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke()
    }
  }, [])

  const drawDecision = useCallback(() => {
    if (!isTrained) return
    const ctx = ctxRef.current
    if (!ctx) return

    const bd = svmRef.current.decisionBoundary()
    const margins = svmRef.current.marginBoundaries()

    if (margins) {
      ctx.fillStyle = 'rgba(200,200,200,0.2)'
      ctx.beginPath()
      ctx.moveTo(toCanvas(margins.upper1.x, margins.upper1.y).x, toCanvas(margins.upper1.x, margins.upper1.y).y)
      ctx.lineTo(toCanvas(margins.upper2.x, margins.upper2.y).x, toCanvas(margins.upper2.x, margins.upper2.y).y)
      ctx.lineTo(toCanvas(margins.lower2.x, margins.lower2.y).x, toCanvas(margins.lower2.x, margins.lower2.y).y)
      ctx.lineTo(toCanvas(margins.lower1.x, margins.lower1.y).x, toCanvas(margins.lower1.x, margins.lower1.y).y)
      ctx.closePath()
      ctx.fill()

      ctx.strokeStyle = '#aaaaaa'
      ctx.lineWidth = 1
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      const u1 = toCanvas(margins.upper1.x, margins.upper1.y)
      const u2 = toCanvas(margins.upper2.x, margins.upper2.y)
      ctx.moveTo(u1.x, u1.y); ctx.lineTo(u2.x, u2.y); ctx.stroke()
      ctx.beginPath()
      const l1 = toCanvas(margins.lower1.x, margins.lower1.y)
      const l2 = toCanvas(margins.lower2.x, margins.lower2.y)
      ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke()
      ctx.setLineDash([])
    }

    if (bd) {
      const p1 = toCanvas(bd.x1, bd.y1)
      const p2 = toCanvas(bd.x2, bd.y2)
      ctx.strokeStyle = '#00ff00'
      ctx.lineWidth = 3
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke()
    }

    // Support vectors
    svmRef.current.supportVectors.forEach(sv => {
      const c = toCanvas(sv.point.x, sv.point.y)
      ctx.strokeStyle = sv.cls === 0 ? colorA : colorB
      ctx.lineWidth = 3
      ctx.beginPath(); ctx.arc(c.x, c.y, 8, 0, Math.PI * 2); ctx.stroke()
    })
  }, [isTrained, toCanvas])

  const drawPoints = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    classAPoints.forEach(p => {
      const c = toCanvas(p.x, p.y)
      ctx.fillStyle = colorA
      ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke()
    })
    classBPoints.forEach(p => {
      const c = toCanvas(p.x, p.y)
      ctx.fillStyle = colorB
      ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke()
    })
  }, [classAPoints, classBPoints, toCanvas])

  const draw = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    drawGrid(); drawDecision(); drawPoints()
  }, [drawGrid, drawDecision, drawPoints])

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
    classAPoints.forEach(p => { if (svmRef.current.predictProb(p) < 0.5) correct++ })
    classBPoints.forEach(p => { if (svmRef.current.predictProb(p) >= 0.5) correct++ })
    return (correct / total) * 100
  }, [classAPoints, classBPoints])

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = (e.target as HTMLCanvasElement).getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const p = toNormalized(x, y)
    if (currentClass === 'A') setClassAPoints(prev => [...prev, p])
    else setClassBPoints(prev => [...prev, p])
    setStatus(`Added point to Class ${currentClass}`)
  }, [currentClass, toNormalized])

  const train = useCallback(() => {
    if (classAPoints.length + classBPoints.length === 0) { setStatus('Add some points first!'); return }
    setStatus('Training SVM...')
    svmRef.current = new SVMClassifier(C)
    const ok = svmRef.current.train(classAPoints, classBPoints)
    setIsTrained(ok)
    if (ok) {
      const acc = calcAccuracy(); setAccuracy(acc)
      setStatus(`Training completed. Accuracy: ${acc.toFixed(1)}%`)
    } else setStatus('Training failed - not enough data')
  }, [classAPoints, classBPoints, C, calcAccuracy])

  const reset = useCallback(() => {
    svmRef.current = new SVMClassifier(C)
    setIsTrained(false); setAccuracy(0); setStatus('Classifier reset')
  }, [C])

  const clearPoints = useCallback(() => {
    setClassAPoints([]); setClassBPoints([])
    setIsTrained(false); setAccuracy(0); setStatus('All points cleared')
  }, [])

  useEffect(() => { if (isTrained) train() }, [C, isTrained, train])

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div className="container">
        <h1 className="font-bold text-2xl">Support Vector Machine</h1>
        <div className="canvas-container">
          <canvas id="svmCanvas" ref={canvasRef} width={width} height={height} onClick={handleCanvasClick} />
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
              <span>C (Regularization):</span>
              <span id="cValue">{C.toFixed(1)}</span>
            </div>
            <input type="range" id="cSlider" min={0.1} max={10.0} step={0.1} value={C} onChange={(e) => setC(parseFloat(e.target.value))} />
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

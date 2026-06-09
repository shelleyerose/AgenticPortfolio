import p5 from 'p5'

// Bauhaus-inspired hero animation. Instance mode so nothing leaks into the
// global namespace. Returns the p5 instance, which exposes a custom
// `setScrollProgress(0..1)` method used to fade/slow the animation on scroll.
export function initSketch(containerId) {
  const container = document.getElementById(containerId)
  if (!container) return null

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const sketch = (p) => {
    // Colors matched to the CSS tokens.
    const RED    = [215, 43, 43]
    const YELLOW = [245, 200, 0]
    const BLUE   = [27, 79, 216]
    const WHITE  = [247, 245, 240]
    const BLACK  = [17, 17, 17]

    let W, H
    let scrollProgress = 0
    let shapes = []

    function initShapes() {
      shapes = [
        // Large slow-drifting red rectangle (low opacity, structural weight)
        { type: 'rect', x: W * 0.6, y: H * 0.3, w: W * 0.5, h: H * 0.4,
          color: RED, alpha: 40, vx: 0.08, rot: 0, vrot: 0.0003 },
        // Orbiting blue circle
        { type: 'circle', cx: W * 0.25, cy: H * 0.5, r: 90,
          orbitR: 60, orbitSpeed: 0.0008, orbitPhase: 0, color: BLUE, alpha: 200 },
        // Smaller orbiting yellow circle
        { type: 'circle', cx: W * 0.75, cy: H * 0.35, r: 45,
          orbitR: 40, orbitSpeed: 0.0012, orbitPhase: Math.PI, color: YELLOW, alpha: 220 },
        // Bold rotating outline rectangle
        { type: 'rect-outline', x: W * 0.5, y: H * 0.62, w: 160, h: 80,
          color: WHITE, alpha: 120, rot: 0, vrot: 0.0015 },
        // Breathing dot grid
        { type: 'dotgrid', color: WHITE, alpha: 60 }
      ]
    }

    p.setup = () => {
      W = container.offsetWidth
      H = container.offsetHeight
      const cnv = p.createCanvas(W, H)
      cnv.parent(containerId)
      p.frameRate(30)
      initShapes()
      if (reduceMotion) {
        p.redraw()
        p.noLoop()
      }
    }

    p.windowResized = () => {
      W = container.offsetWidth
      H = container.offsetHeight
      p.resizeCanvas(W, H)
      initShapes()
      if (reduceMotion) p.redraw()
    }

    p.draw = () => {
      const globalAlpha = p.map(scrollProgress, 0, 0.6, 1, 0, true)
      const speedMult   = reduceMotion ? 0 : p.map(scrollProgress, 0, 0.8, 1, 0.1, true)
      const t = p.frameCount * speedMult

      p.background(...BLACK)

      // Horizontal rule lines
      p.strokeWeight(1)
      for (let i = 0; i < 4; i++) {
        const y = (i + 1) * H / 5
        const lineLen = (W * 0.3) * (0.7 + 0.3 * Math.sin(t * 0.004 + i))
        p.stroke(WHITE[0], WHITE[1], WHITE[2], 50 * globalAlpha)
        p.noFill()
        p.line(W * 0.05, y, W * 0.05 + lineLen, y)
      }

      for (const s of shapes) {
        const a = s.alpha * globalAlpha

        if (s.type === 'rect') {
          s.x += s.vx * speedMult
          s.rot += s.vrot * speedMult
          if (s.x > W * 1.2) s.x = -s.w
          p.push()
          p.translate(s.x, s.y)
          p.rotate(s.rot)
          p.noStroke()
          p.fill(s.color[0], s.color[1], s.color[2], a)
          p.rect(-s.w / 2, -s.h / 2, s.w, s.h)
          p.pop()

        } else if (s.type === 'circle') {
          const angle = t * s.orbitSpeed + s.orbitPhase
          const x = s.cx + Math.cos(angle) * s.orbitR
          const y = s.cy + Math.sin(angle) * s.orbitR
          p.noStroke()
          p.fill(s.color[0], s.color[1], s.color[2], a)
          p.circle(x, y, s.r * 2)

        } else if (s.type === 'rect-outline') {
          s.rot += s.vrot * speedMult
          p.push()
          p.translate(s.x, s.y)
          p.rotate(s.rot)
          p.noFill()
          p.stroke(s.color[0], s.color[1], s.color[2], a)
          p.strokeWeight(3)
          p.rect(-s.w / 2, -s.h / 2, s.w, s.h)
          p.pop()

        } else if (s.type === 'dotgrid') {
          const cols = 8, rows = 5
          const offsetX = 4 * Math.sin(t * 0.003)
          const offsetY = 4 * Math.sin(t * 0.003 + 1)
          p.noStroke()
          p.fill(s.color[0], s.color[1], s.color[2], a)
          for (let c = 0; c <= cols; c++) {
            for (let r = 0; r <= rows; r++) {
              p.circle((c / cols) * W + offsetX, (r / rows) * H + offsetY, 6)
            }
          }
        }
      }
    }

    // Custom method consumed by scroll.js
    p.setScrollProgress = (v) => {
      scrollProgress = v
      if (reduceMotion) p.redraw()
    }
  }

  return new p5(sketch)
}

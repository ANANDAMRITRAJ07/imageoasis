import { useEffect, useRef } from 'react'

const FONT = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace'
const ART_W = 640 // width the photo is scaled to before it becomes characters

// Characters from dark to bright. Each cell keeps one fixed pick from its group.
const RAMP = [
  [' '],
  ['.', '·', '`', ','],
  [':', ';', '-', '~', '_'],
  ['=', '+', '<', '>', '/', '|', '1', 'i'],
  ['*', 'x', 'o', 'c', 'z', 'k', 'n', 'u'],
  ['X', 'O', 'Z', 'H', 'N', 'W', '8', '&', '$'],
  ['#', '%', '@', 'B', 'M', '0'],
]

// Orange, from faint to bright (same hue as the site accent)
const STYLES = Array.from({ length: 16 }, (_, k) => {
  const t = k / 15
  return `rgba(255,${Math.round(90 + t * 70)},${Math.round(31 + t * 55)},${(
    0.12 +
    0.88 * t
  ).toFixed(2)})`
})

const SAMPLES = [
  [0.25, 0.25],
  [0.75, 0.25],
  [0.25, 0.75],
  [0.75, 0.75],
]

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// Scales the photo, optionally removes a blue sky, then turns it into
// grey tones with extra contrast so the folds of the stone show up.
function drawPhoto(actx, img, removeSky) {
  const w = ART_W
  const h = Math.round((ART_W * img.height) / img.width)
  actx.canvas.width = w
  actx.canvas.height = h
  actx.fillStyle = '#000'
  actx.fillRect(0, 0, w, h)
  actx.drawImage(img, 0, 0, w, h)

  const data = actx.getImageData(0, 0, w, h)
  const px = data.data
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i]
    const g = px[i + 1]
    const b = px[i + 2]
    let l = (r * 0.3 + g * 0.59 + b * 0.11) / 255

    if (removeSky) {
      // Strong blue means sky. Fade it to black with a soft edge.
      l *= 1 - clamp((b - r - 40) / 40)
    }

    l = clamp((l - 0.3) * 1.7) // contrast: shadows drop, highlights stay
    px[i] = px[i + 1] = px[i + 2] = l * 255
  }
  actx.putImageData(data, 0, 0)
  return { w, h }
}

export default function AsciiStatue({
  src,
  label = 'a statue',
  removeSky = true,
}) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!src) return
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let cancelled = false
    let raf = 0
    let visible = true
    let artData = null
    let aw = ART_W
    let ah = ART_W
    let grid = null
    let tick = 0
    let pointer = false
    const light = { x: 0.5, y: 0.3, tx: 0.5, ty: 0.3 }

    // Hidden canvas that holds the grey-tone version of the photo
    const art = document.createElement('canvas')
    const actx = art.getContext('2d', { willReadFrequently: true })

    const loadArt = () =>
      new Promise((resolve) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => resolve(null)
        img.src = src
      })

    const layout = () => {
      if (!artData) return
      const width = wrap.clientWidth
      if (!width) return

      const fontSize = width < 420 ? 7 : width < 600 ? 9 : 10
      ctx.font = `500 ${fontSize}px ${FONT}`
      const charW = ctx.measureText('M').width
      const lineH = fontSize * 1.12
      const cols = Math.floor(width / charW)
      const rows = Math.round(cols * (ah / aw) * (charW / lineH))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      // Changing canvas size resets its settings, so set them again after
      canvas.width = Math.round(cols * charW * dpr)
      canvas.height = Math.round(rows * lineH * dpr)
      canvas.style.width = `${cols * charW}px`
      canvas.style.height = `${rows * lineH}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `500 ${fontSize}px ${FONT}`
      ctx.textBaseline = 'top'

      const base = new Float32Array(cols * rows)
      const seeds = new Uint8Array(cols * rows)
      const cw = aw / cols
      const ch = ah / rows

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let sum = 0
          for (const [fx, fy] of SAMPLES) {
            const x = Math.min(aw - 1, Math.floor((i + fx) * cw))
            const y = Math.min(ah - 1, Math.floor((j + fy) * ch))
            sum += artData[(y * aw + x) * 4]
          }
          const idx = j * cols + i
          base[idx] = sum / SAMPLES.length / 255
          seeds[idx] = (i * 53 + j * 97 + ((i * j) % 7) * 13) % 251
        }
      }

      grid = { cols, rows, base, seeds, charW, lineH }
    }

    const render = () => {
      if (!grid) return
      const { cols, rows, base, seeds, charW, lineH } = grid
      ctx.clearRect(0, 0, cols * charW, rows * lineH)

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const idx = j * cols + i
          const b0 = base[idx]
          if (b0 < 0.05) continue

          const dx = i / cols - light.x
          const dy = j / rows - light.y
          const f = Math.exp(-(dx * dx * 0.6 + dy * dy) * 9)
          const b = Math.min(1, b0 * (0.4 + 0.95 * f))

          const level = Math.min(RAMP.length - 1, Math.floor(b * RAMP.length))
          if (level === 0) continue

          const group = RAMP[level]
          const sparkle = (i * 31 + j * 17 + tick) % 29 === 0 ? 1 : 0
          ctx.fillStyle = STYLES[Math.min(15, Math.floor(b * 16))]
          ctx.fillText(group[(seeds[idx] + sparkle) % group.length], i * charW, j * lineH)
        }
      }
    }

    let last = 0
    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t - last < 33) return // about 30 frames per second
      last = t

      if (!pointer) {
        light.tx = 0.5 + 0.34 * Math.sin(t / 3200)
        light.ty = 0.4 + 0.18 * Math.sin(t / 2300 + 1)
      }
      light.x += (light.tx - light.x) * 0.1
      light.y += (light.ty - light.y) * 0.1
      tick = Math.floor(t / 450)
      render()
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      light.tx = (e.clientX - r.left) / r.width
      light.ty = (e.clientY - r.top) / r.height
      pointer = true
    }
    const onLeave = () => {
      pointer = false
    }
    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)

    // Pause drawing when the statue is off screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(wrap)

    const ro = new ResizeObserver(() => {
      layout()
      if (reduce) render()
    })
    ro.observe(wrap)

    const start = async () => {
      const img = await loadArt()
      if (cancelled || !img) return
      const size = drawPhoto(actx, img, removeSky)
      aw = size.w
      ah = size.h
      artData = actx.getImageData(0, 0, aw, ah).data
      layout()
      if (reduce) render()
      else raf = requestAnimationFrame(loop)
    }

    // Wait briefly for the mono font so the first frame uses it
    const fontReady = document.fonts?.load
      ? document.fonts.load(`500 10px "JetBrains Mono"`).catch(() => {})
      : Promise.resolve()
    Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(start)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [src, removeSky])

  return (
    <div ref={wrapRef} className="relative w-full min-w-0">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`ASCII art of ${label}`}
        className="mx-auto block"
      />
    </div>
  )
}
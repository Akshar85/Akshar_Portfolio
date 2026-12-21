import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, AtSign, BriefcaseBusiness, Cpu, Github, GraduationCap, House, Mail, Moon, Orbit, Sun, UserRound, Waypoints, Wrench, X } from 'lucide-react'
import ParticleTitle from './components/ui/particle-title'

type Section = 'home' | 'about' | 'projects' | 'experience' | 'skills' | 'contact'
const sections: { id: Section; label: string; icon: typeof House; index: string }[] = [
  { id: 'home', label: 'Home', icon: House, index: '01' }, { id: 'about', label: 'About', icon: UserRound, index: '02' },
  { id: 'projects', label: 'Projects', icon: Waypoints, index: '03' }, { id: 'experience', label: 'Experience', icon: BriefcaseBusiness, index: '04' },
  { id: 'skills', label: 'Skills', icon: Orbit, index: '05' }, { id: 'contact', label: 'Contact', icon: AtSign, index: '06' },
]

const projects = [
  { n: '01', title: 'CYBRO', category: 'ROBOTICS · 2025', description: 'A six-wheel rover that translates hand gestures into movement, steering and robotic-arm control.', stack: 'Raspberry Pi / MediaPipe / UDP', url: 'https://github.com/Akshar85' },
  { n: '02', title: 'Gamma–Gamma DAQ', category: 'RESEARCH · 2025', description: 'Real-time coincidence spectrum acquisition and visualisation, built with the Physical Research Laboratory.', stack: 'C++ / POSIX SHM / Dash', url: 'https://github.com/Akshar85' },
  { n: '03', title: '3D Music Visualiser', category: 'WEBGL · 2024', description: 'A browser based audio experience where frequency data animates custom 3D scenes in real time.', stack: 'Three.js / Web Audio / FFT', url: 'https://github.com/Akshar85' },
]

const skillGroups = [
  { name: 'SOFTWARE', skills: ['Python', 'Django', 'REST APIs', 'JavaScript', 'C / C++', 'Java'] },
  { name: 'PHYSICAL SYSTEMS', skills: ['Raspberry Pi', 'Arduino', 'GPIO / I2C', 'ROS 2', 'Motor control', 'Embedded Linux'] },
  { name: 'REAL TIME + VISION', skills: ['Multithreading', 'POSIX shared memory', 'UDP / TCP', 'OpenCV', 'MediaPipe', 'NumPy / FFT'] },
  { name: 'TOOLS + VISUALS', skills: ['Git', 'Three.js', 'Plotly / Dash', 'PyQt5', 'MySQL', 'AWS'] },
]

function PortraitParticles({ theme }: { theme: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, active: false })
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let particles: { x: number; y: number; lum: number; radius: number; jx: number; jy: number; sx: number; sy: number; phase: number; drift: number }[] = []

    const build = () => {
      const bounds = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, bounds.width), height = Math.max(1, bounds.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const source = document.createElement('canvas')
      source.width = Math.round(width)
      source.height = Math.round(height)
      const sourceCtx = source.getContext('2d', { willReadFrequently: true })
      if (!sourceCtx) return
      sourceCtx.fillStyle = '#000'
      sourceCtx.fillRect(0, 0, source.width, source.height)
      const w = source.width, h = source.height, cx = w * .5
      const sculpture = sourceCtx.createRadialGradient(cx, h * .43, w * .035, cx, h * .43, w * .7)
      sculpture.addColorStop(0, '#353740')
      sculpture.addColorStop(.48, '#777982')
      sculpture.addColorStop(.82, '#e8e9ee')
      sculpture.addColorStop(1, '#aeb1ba')
      sourceCtx.fillStyle = sculpture

      // Rounded head and tapered jaw from the reference bust silhouette.
      sourceCtx.beginPath()
      sourceCtx.moveTo(cx, h * .075)
      sourceCtx.bezierCurveTo(w * .32, h * .075, w * .245, h * .15, w * .245, h * .30)
      sourceCtx.bezierCurveTo(w * .245, h * .43, w * .30, h * .51, w * .395, h * .565)
      sourceCtx.lineTo(w * .405, h * .645)
      sourceCtx.lineTo(w * .595, h * .645)
      sourceCtx.lineTo(w * .605, h * .565)
      sourceCtx.bezierCurveTo(w * .70, h * .51, w * .755, h * .43, w * .755, h * .30)
      sourceCtx.bezierCurveTo(w * .755, h * .15, w * .68, h * .075, cx, h * .075)
      sourceCtx.closePath()
      sourceCtx.fill()

      // Neck and broad shoulders form the bust base.
      sourceCtx.beginPath()
      sourceCtx.moveTo(w * .405, h * .535)
      sourceCtx.bezierCurveTo(w * .405, h * .64, w * .34, h * .67, w * .25, h * .715)
      sourceCtx.bezierCurveTo(w * .14, h * .77, w * .035, h * .80, w * .02, h * .94)
      sourceCtx.lineTo(w * .02, h * .99)
      sourceCtx.lineTo(w * .98, h * .99)
      sourceCtx.lineTo(w * .98, h * .94)
      sourceCtx.bezierCurveTo(w * .965, h * .80, w * .86, h * .77, w * .75, h * .715)
      sourceCtx.bezierCurveTo(w * .66, h * .67, w * .595, h * .64, w * .595, h * .535)
      sourceCtx.closePath()
      sourceCtx.fill()

      const pixels = sourceCtx.getImageData(0, 0, source.width, source.height).data
      const step = 5
      let seed = 1337
      const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
      particles = []
      for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
        const index = (Math.floor(y) * w + Math.floor(x)) * 4
        const lum = .299 * pixels[index] + .587 * pixels[index + 1] + .114 * pixels[index + 2]
        if (lum < 28) continue
        const angle = random() * Math.PI * 2, radius = Math.sqrt(random())
        particles.push({ x, y, lum, radius: Math.max(.8, lum / 255 * step * .48), jx: (random() - .5) * step * 1.45, jy: (random() - .5) * step * 1.45, sx: Math.cos(angle) * w * .34 * radius, sy: Math.sin(angle) * h * .24 * radius + h * (.25 + random() * .75) * .38, phase: random() * Math.PI * 2, drift: 2 + random() * 8 })
      }
    }

    const draw = (time: number) => {
      const bounds = canvas.getBoundingClientRect()
      const width = bounds.width, height = bounds.height
      ctx.clearRect(0, 0, width, height)
      const pulse = reduced ? .08 : .11 + (Math.sin(time * .0007) + 1) * .055
      const jitterMix = Math.min(1, pulse * 1.8)
      const scatterMix = pulse * .6
      for (const p of particles) {
        let x = p.x + p.jx * jitterMix + p.sx * scatterMix + Math.sin(time * .0015 + p.phase) * p.drift * scatterMix
        let y = p.y + p.jy * jitterMix + p.sy * scatterMix
        if (pointer.current.active) {
          const dx = x - pointer.current.x, dy = y - pointer.current.y
          const distance = Math.hypot(dx, dy)
          const reach = Math.min(width, height) * .2
          if (distance > 0 && distance < reach) {
            const falloff = (reach - distance) / reach
            const push = falloff * falloff * Math.min(width, height) * .12
            x += dx / distance * push
            y += dy / distance * push
          }
        }
        const norm = p.lum / 255
        const shade = theme === 'dark' ? Math.round(112 + norm * 143) : Math.round(18 + (1 - norm) * 65)
        const alpha = theme === 'dark' ? .46 + norm * .5 : .55 + (1 - norm) * .4
        ctx.fillStyle = `rgba(${shade},${shade},${Math.min(255, shade + (theme === 'dark' ? 6 : 0))},${alpha})`
        ctx.beginPath()
        ctx.arc(x, y, p.radius * (1 - scatterMix * .28), 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }

    const observer = new ResizeObserver(() => { build(); if (reduced) draw(0) })
    observer.observe(canvas)
    build()
    if (reduced) draw(0)
    else raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); observer.disconnect() }
  }, [theme])

  const pointAt = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true }
  }
  return <canvas className="portrait-canvas" ref={canvasRef} aria-label="Interactive particle bust portrait" role="img" onPointerMove={pointAt} onPointerDown={pointAt} onPointerLeave={() => { pointer.current.active = false }} onPointerUp={() => { pointer.current.active = false }} />
}

type MorphParticle = { x: number; y: number; tx: number; ty: number; homeX: number; homeY: number; vx: number; vy: number; r: number; color: string; phase: number; dynamic: boolean }

function ParticleMorphLayer({ active, theme }: { active: Section; theme: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const root = document.querySelector('.app-shell')
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: true })
    if (!root || !canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let particles: MorphParticle[] = []
    let frame = 0
    let rebuilding = 0
    let cycle = 0
    let pointer = { x: -1000, y: -1000, movedAt: 0 }
    let running = false

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.ceil(window.innerWidth * dpr)
      canvas.height = Math.ceil(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      running = true
      const width = window.innerWidth
      const height = window.innerHeight
      ctx.clearRect(0, 0, width, height)
      let unsettled = false
      for (const p of particles) {
        const dx = p.tx - p.x
        const dy = p.ty - p.y
        p.vx = (p.vx + dx * .14) * .68
        p.vy = (p.vy + dy * .14) * .68
        const pointerIsActive = !reduced && performance.now() - pointer.movedAt < 130
        if (pointerIsActive) {
          const mx = p.x - pointer.x
          const my = p.y - pointer.y
          const distance = Math.hypot(mx, my)
          if (distance < 46 && distance > 0) {
            const force = (46 - distance) * (p.dynamic ? .012 : .002)
            p.vx += mx / distance * force
            p.vy += my / distance * force
          }
        }
        p.x += p.vx
        p.y += p.vy
        if (Math.abs(dx) > .3 || Math.abs(dy) > .3 || Math.abs(p.vx) > .16 || Math.abs(p.vy) > .16) unsettled = true
        const shimmer = reduced ? 1 : .86 + Math.sin(performance.now() * .0012 + p.phase) * .14
        ctx.globalAlpha = shimmer * .5
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      if (!reduced && (unsettled || performance.now() - pointer.movedAt < 130)) frame = requestAnimationFrame(draw)
      else {
        running = false
        if (!reduced) document.documentElement.classList.remove('particle-morphing')
      }
    }

    const start = () => {
      if (reduced) {
        for (const p of particles) { p.x = p.tx; p.y = p.ty; p.vx = 0; p.vy = 0 }
        draw()
      } else if (!running) frame = requestAnimationFrame(draw)
    }

    const scheduleParticleCycle = () => {
      window.clearTimeout(cycle)
      if (reduced) return
      cycle = window.setTimeout(() => {
        const spread = Math.min(window.innerWidth, window.innerHeight) * .08
        for (const p of particles) {
          const angle = Math.random() * Math.PI * 2
          const radius = Math.sqrt(Math.random()) * spread
          p.tx = p.homeX + Math.cos(angle) * radius
          p.ty = p.homeY + Math.sin(angle) * radius
          p.dynamic = true
        }
        document.documentElement.classList.add('particle-morphing')
        start()
        cycle = window.setTimeout(() => {
          for (const p of particles) { p.tx = p.homeX; p.ty = p.homeY; p.dynamic = false }
          document.documentElement.classList.add('particle-morphing')
          start()
          scheduleParticleCycle()
        }, 1450)
      }, 5200)
    }

    const rebuild = (assemble = true) => {
      window.clearTimeout(cycle)
      cancelAnimationFrame(frame)
      running = false
      document.documentElement.classList.remove('particle-rendering')
      const offscreen = document.createElement('canvas')
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = window.innerWidth
      const height = window.innerHeight
      offscreen.width = Math.ceil(width * dpr)
      offscreen.height = Math.ceil(height * dpr)
      const paint = offscreen.getContext('2d', { willReadFrequently: true })
      if (!paint) return
      paint.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint.clearRect(0, 0, width, height)

      const drawText = (text: string, x: number, y: number, font: string, color: string, maxWidth?: number, lineHeight = 16) => {
        paint.font = font
        paint.fillStyle = color
        paint.textBaseline = 'middle'
        const words = text.split(/\s+/)
        let line = ''
        let lineY = y
        for (const word of words) {
          const next = line ? `${line} ${word}` : word
          if (maxWidth && line && paint.measureText(next).width > maxWidth) {
            paint.fillText(line, x, lineY)
            line = word
            lineY += lineHeight
          } else line = next
        }
        if (line) paint.fillText(line, x, lineY, maxWidth)
      }

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      let node = walker.nextNode()
      const range = document.createRange()
      while (node) {
        const textNode = node as Text
        const parent = textNode.parentElement
        const value = textNode.data
        const insideActiveStage = !parent?.closest('.stage') || !!parent.closest(`.stage-${active}`)
        if (parent && value.trim() && insideActiveStage && !parent.closest('script,style,canvas,[aria-hidden="true"]')) {
          const style = getComputedStyle(parent)
          const font = style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
          const words = /\S+/g
          let match: RegExpExecArray | null
          while ((match = words.exec(value)) !== null) {
            range.setStart(textNode, match.index)
            range.setEnd(textNode, match.index + match[0].length)
            const rects = range.getClientRects()
            for (const rect of rects) {
              if (rect.width < 1 || rect.height < 1) continue
              paint.font = font
              paint.fillStyle = style.color
              paint.textAlign = 'center'
              paint.textBaseline = 'middle'
              paint.fillText(match[0], rect.left + rect.width / 2, rect.top + rect.height / 2, Math.max(1, rect.width))
            }
          }
        }
        node = walker.nextNode()
      }

      root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input:not([type="hidden"]),textarea').forEach(field => {
        const rect = field.getBoundingClientRect()
        if (rect.width < 2 || rect.height < 2 || (field.closest('.stage') && !field.closest(`.stage-${active}`))) return
        const style = getComputedStyle(field)
        const placeholderStyle = field.value ? style : getComputedStyle(field, '::placeholder')
        const text = field.value || field.placeholder
        const x = rect.left + parseFloat(style.paddingLeft || '0')
        const y = rect.top + rect.height / 2
        const maxWidth = rect.width - parseFloat(style.paddingLeft || '0') - parseFloat(style.paddingRight || '0')
        drawText(text, x, y, style.font, placeholderStyle.color || style.color, field instanceof HTMLTextAreaElement ? maxWidth : undefined, parseFloat(style.lineHeight) || 18)
      })

      const pixels = paint.getImageData(0, 0, offscreen.width, offscreen.height).data
      const stride = Math.max(1, Math.round(Math.max(2, Math.sqrt(width * height / 650000)) * dpr))
      const targets: { x: number; y: number; color: string; r: number }[] = []
      const particleInk = theme === 'dark' ? 'rgba(241,245,249,.98)' : 'rgba(15,23,42,.98)'
      for (let py = 0; py < offscreen.height; py += stride) {
        for (let px = 0; px < offscreen.width; px += stride) {
          const index = (py * offscreen.width + px) * 4
          const alpha = pixels[index + 3]
          if (!alpha || alpha < 35) continue
          targets.push({ x: px / dpr, y: py / dpr, color: particleInk, r: .78 + Math.random() * .58 })
        }
      }
      const limit = 90000
      const sampleEvery = Math.max(1, Math.ceil(targets.length / limit))
      particles = targets.filter((_, index) => index % sampleEvery === 0).map(target => {
        const dynamic = assemble && !reduced
        const spread = assemble ? (dynamic ? 26 : .4) : 0
        return { x: target.x + (Math.random() - .5) * spread, y: target.y + (Math.random() - .5) * spread * .65, tx: target.x, ty: target.y, homeX: target.x, homeY: target.y, vx: 0, vy: 0, r: target.r, color: target.color, phase: Math.random() * Math.PI * 2, dynamic }
      })
      document.documentElement.classList.add('particle-rendering')
      if (assemble && !reduced) document.documentElement.classList.add('particle-morphing')
      else document.documentElement.classList.remove('particle-morphing')
      setCanvasSize()
      start()
      scheduleParticleCycle()
    }

    const scheduleRebuild = (assemble = true) => {
      cancelAnimationFrame(rebuilding)
      rebuilding = requestAnimationFrame(() => rebuild(assemble))
    }
    const onScroll = () => scheduleRebuild(false)
    const onResize = () => scheduleRebuild(false)
    const onInput = () => scheduleRebuild()
    const onPointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY, movedAt: performance.now() }
      start()
    }
    const onPointerLeave = () => { pointer.movedAt = 0; start() }
    const observer = new MutationObserver(() => scheduleRebuild())
    observer.observe(root, { subtree: true, childList: true, characterData: true })
    root.addEventListener('input', onInput, true)
    root.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerLeave)
    window.addEventListener('pointercancel', onPointerLeave)
    window.addEventListener('blur', onPointerLeave)
    document.addEventListener('pointerleave', onPointerLeave)
    rebuild()
    document.fonts?.ready.then(() => scheduleRebuild(false))
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(rebuilding)
      window.clearTimeout(cycle)
      observer.disconnect()
      root.removeEventListener('input', onInput, true)
      root.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerLeave)
      window.removeEventListener('pointercancel', onPointerLeave)
      window.removeEventListener('blur', onPointerLeave)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.documentElement.classList.remove('particle-rendering')
      document.documentElement.classList.remove('particle-morphing')
    }
  }, [active, theme])

  return <canvas ref={canvasRef} className="particle-morph-layer" aria-hidden="true" />
}

function App() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<Section>('home')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('akshar-theme') as 'dark' | 'light') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [navPosition, setNavPosition] = useState(() => ({ x: window.innerWidth / 2, y: window.innerHeight - 58 }))
  const navDrag = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number; moved: boolean } | null>(null)
  const skipNavClick = useRef(false)
  const [sent, setSent] = useState(false)
  const [formErrors, setFormErrors] = useState<Partial<Record<'name' | 'phone' | 'email' | 'message', string>>>({})
  const section = sections.find((s) => s.id === active)!
  useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f8fafc'); localStorage.setItem('akshar-theme', theme) }, [theme])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable="true"]')) return; const i = sections.findIndex(s => s.id === active); if (e.key === 'ArrowRight') setActive(sections[(i + 1) % sections.length].id); if (e.key === 'ArrowLeft') setActive(sections[(i + sections.length - 1) % sections.length].id); if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [active])
  const navigate = (id: Section) => { setActive(id); setMenuOpen(false) }
  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const errors: Partial<Record<'name' | 'phone' | 'email' | 'message', string>> = {}
    if (!name) errors.name = 'Enter your name.'
    else if (!/^[\p{L}]+(?:\s+[\p{L}]+)*$/u.test(name)) errors.name = 'Use letters and spaces only.'
    if (phone && !/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Use 7–15 digits with an optional + at the start. No spaces or symbols.'
    if (!email) errors.email = 'Enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter a valid email address.'
    if (!message) errors.message = 'Add a short message.'
    setFormErrors(errors)
    setSent(Object.keys(errors).length === 0)
  }
  const clearContactError = (field: 'name' | 'phone' | 'email' | 'message') => {
    setFormErrors(current => ({ ...current, [field]: undefined }))
    setSent(false)
  }
  const clampNav = (x: number, y: number, expanded = menuOpen) => { const edge = expanded ? 100 : 28; return { x: Math.max(edge, Math.min(window.innerWidth - edge, x)), y: Math.max(edge, Math.min(window.innerHeight - edge, y)) } }
  const beginNavDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    navDrag.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: navPosition.x, originY: navPosition.y, moved: false }
    skipNavClick.current = false
  }
  const moveNavDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = navDrag.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.startX, dy = event.clientY - drag.startY
    if (Math.hypot(dx, dy) > 5) drag.moved = true
    if (drag.moved) setNavPosition(clampNav(drag.originX + dx, drag.originY + dy))
  }
  const endNavDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (navDrag.current?.pointerId !== event.pointerId) return
    skipNavClick.current = navDrag.current.moved
    navDrag.current = null
  }
  useEffect(() => { const resize = () => setNavPosition(p => clampNav(p.x, p.y, menuOpen)); window.addEventListener('resize', resize); return () => window.removeEventListener('resize', resize) }, [menuOpen])
  return <><a className="skip-link" href="#page-content">Skip to content</a><main id="page-content" className="app-shell">
    <div className="ambient-grid" aria-hidden="true" />
    <header className="topbar">
      <button className="identity" onClick={() => navigate('home')} aria-label="Go to home"><span className="identity-mark">A<span>.</span></span><span className="identity-copy"><b>AKSHAR RATANPARA</b><small>SOFTWARE ENGINEER · AHMEDABAD, IN</small></span></button>
      <div className="top-actions"><span className="availability"><i /> OPEN TO GOOD PROBLEMS</span><button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}<span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span></button></div>
    </header>
    <div className="corner-meta"><span>PORTFOLIO / 2025—26</span><span className="meta-line" /><span>22°59′ N&nbsp; 72°35′ E</span></div>

    <AnimatePresence mode="wait">
      <motion.section key={active} className={`stage stage-${active}`} initial={reduceMotion ? false : { opacity: 0, filter: 'blur(8px)', scale: .985 }} animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, filter: 'blur(8px)', scale: 1.012 }} transition={{ duration: reduceMotion ? 0 : .42, ease: [.22, 1, .36, 1] }}>
        <div className="stage-kicker"><span className="kicker-dot" /> {section.index} / 06 <span className="kicker-rule" /> {active === 'home' ? 'SOFTWARE · ROBOTICS · EMBEDDED' : section.label.toUpperCase()}</div>
        <ParticleTitle text={active === 'home' ? 'AKSHAR' : active.toUpperCase()} className="particle-title" />

        {active === 'home' && <>
          <div className="hero-portrait"><div className="portrait-ring ring-one"/><div className="portrait-ring ring-two"/><PortraitParticles theme={theme}/><div className="portrait-tag"><span>FIG. 01</span><span>HUMAN × MACHINE</span></div><div className="portrait-crosshair">＋</div></div>
          <div className="hero-copy"><div className="hero-role">SOFTWARE ENGINEER <span>BASED IN AHMEDABAD, INDIA</span></div><h1>Building where<br/>software meets <em>matter.</em></h1><p>I’m Akshar — a software developer drawn to the moment code leaves the screen and starts moving something real.</p><button className="text-link" onClick={() => navigate('about')}>FOLLOW THE SIGNAL <ArrowDownRight size={17}/></button></div>
          <div className="hero-side"><span>CS GRADUATE · INDUS UNIVERSITY</span><span className="vertical-rule"/><span>SOFTWARE / ROBOTICS / SYSTEMS</span></div>
          <div className="hero-index"><b>01</b><span>THE<br/>ORIGIN</span></div>
        </>}

        {active === 'about' && <div className="content-panel about-panel"><div className="section-intro"><span className="eyebrow">A PATH OF CURIOSITY</span><h1>From first principles<br/>to <em>physical systems.</em></h1><p>Computer Science graduate, software engineer, and lifelong tinkerer. I’m interested in what happens when thoughtful software meets the physical world.</p></div><div className="journey-line">
          {[['BEFORE 2019','01','CLASS X','Genius International School, Keshod, Junagadh','81.33%'],['2019 — 2021','02','CLASS XII · SCIENCE','Dev International School','80.92%'],['2021 — 2025','03','B.TECH · COMPUTER SCIENCE','Indus University, Ahmedabad','CGPA 8.48 / 10'],['FEB — MAY 2025','04','RESEARCH INTERN','Physical Research Laboratory','Real-time gamma–gamma DAQ'],['AUG 2025 — NOW','05','JUNIOR SOFTWARE DEVELOPER','Ingenious Minds Lab Solutions','Web applications · APIs · product UI']].map(x => <article className="journey-item" key={x[1]}><span className="journey-year">{x[0]}</span><span className="journey-node">{x[1]}</span><div><span className="eyebrow">{x[2]}</span><h3>{x[3]}</h3><p>{x[4]}</p></div></article>)}
        </div><div className="about-foot"><GraduationCap size={17}/><span>GATE 2025 QUALIFIED · SCORE 331</span><span className="slash">/</span><span>ENGLISH · HINDI · GUJARATI · GERMAN A2</span></div></div>}

        {active === 'projects' && <div className="content-panel projects-panel"><div className="section-intro"><span className="eyebrow">SELECTED BUILDS · 2024—25</span><h1>Curiosity,<br/><em>made tangible.</em></h1><p>Systems that move, listen, visualise, or keep up when the data starts flowing.</p><a className="text-link" href="https://github.com/Akshar85" target="_blank" rel="noreferrer">ALL REPOSITORIES <ArrowUpRight size={16}/></a></div><div className="project-list">{projects.map(p=><a className="project-item" href={p.url} target="_blank" rel="noreferrer" key={p.n}><div className="project-top"><span>{p.n} / {p.category}</span><ArrowUpRight size={18}/></div><h3>{p.title}</h3><p>{p.description}</p><div className="project-stack">{p.stack}</div></a>)}</div></div>}

        {active === 'experience' && <div className="content-panel experience-panel"><div className="section-intro"><span className="eyebrow">THE WORK SO FAR</span><h1>Learning by<br/><em>making it work.</em></h1><p>From research instrumentation to responsive product interfaces, my work follows the question: how can this be more reliable, useful, and clear?</p></div><div className="experience-list"><article className="experience-entry"><div className="exp-date">08.2025 — PRESENT<span>AHMEDABAD, IN</span></div><div className="exp-marker"><span/></div><div className="exp-detail"><span className="eyebrow">01 / PROFESSIONAL</span><h3>Junior Software Developer</h3><h4>Ingenious Minds Lab Solutions Pvt. Ltd.</h4><p>Building and maintaining responsive web applications across frontend and backend. Implementing Django features and REST API integrations, refining interfaces, and debugging application behaviour in an Agile team.</p><div className="tags"><span>PYTHON</span><span>DJANGO</span><span>REST API</span><span>JAVASCRIPT</span><span>GIT</span></div></div></article><article className="experience-entry"><div className="exp-date">02.2025 — 05.2025<span>AHMEDABAD, IN</span></div><div className="exp-marker"><span/></div><div className="exp-detail"><span className="eyebrow">02 / RESEARCH</span><h3>Research Intern</h3><h4>Physical Research Laboratory · Geosciences Division</h4><p>Engineered a real-time coincidence gamma–gamma data acquisition and visualisation system. Built a C++ acquisition engine with interrupt-driven GPIO reads and POSIX shared memory, plus WebSocket controls and live Dash visualisation. Replaced a legacy setup, sustaining up to 60 kHz in experimental use.</p><div className="tags"><span>C++</span><span>RASPBERRY PI</span><span>POSIX SHM</span><span>PYTHON DASH</span><span>WEBSOCKETS</span></div></div></article></div></div>}

        {active === 'skills' && <div className="content-panel skills-panel"><div className="section-intro"><span className="eyebrow">A TOOLKIT IN MOTION</span><h1>Across the<br/><em>stack and circuit.</em></h1><p>Comfortable moving between an API, a thread, a sensor, and the interface that brings it together.</p><div className="skill-orbit"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><span className="orbit-core"><Cpu size={27}/></span><span className="orbit-label l1">CODE</span><span className="orbit-label l2">SIGNAL</span><span className="orbit-label l3">MOTION</span><i className="orbit-particle op1"/><i className="orbit-particle op2"/><i className="orbit-particle op3"/></div></div><div className="skill-groups">{skillGroups.map((g,i)=><div className="skill-group" key={g.name}><div className="skill-group-head"><span>0{i+1}</span><h3>{g.name}</h3><Wrench size={14}/></div><div className="skill-chips">{g.skills.map(s=><span key={s}>{s}</span>)}</div></div>)}<div className="cert-strip"><span className="eyebrow">CERTIFIED / LEARNING IN PUBLIC</span><p>AWS Academy Machine Learning Foundations <i/> AWS Cloud Computing <i/> Java Programming Masterclass <i/> Automate Everything with Python</p></div></div></div>}

        {active === 'contact' && <div className="content-panel contact-panel"><div className="section-intro"><span className="eyebrow">OPEN CHANNEL</span><h1>Have a good<br/><em>problem to solve?</em></h1><p>Let’s talk about software, robotics, or the interesting space between them.</p><div className="contact-direct"><a href="mailto:aksharratanapara@gmail.com"><Mail size={15}/> AKSHARRATANAPARA@GMAIL.COM <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/akshar85" target="_blank" rel="noreferrer"><AtSign size={15}/> LINKEDIN / AKSHAR85 <ArrowUpRight size={13}/></a></div></div><form className="contact-form" noValidate onSubmit={submitContact}>
          <div className="form-heading"><span className="form-pulse"/> MESSAGE TERMINAL <span>LOCAL ONLY ? 01</span></div>
          <label htmlFor="contact-name"><span>01 / YOUR NAME</span><div className="field-control"><input id="contact-name" name="name" required placeholder="Name" autoComplete="name" aria-invalid={!!formErrors.name} aria-describedby={formErrors.name ? 'contact-name-error' : undefined} onChange={() => clearContactError('name')}/>{formErrors.name && <small className="field-error" id="contact-name-error" role="alert">{formErrors.name}</small>}</div></label>
          <label htmlFor="contact-phone"><span>02 / PHONE</span><div className="field-control"><input id="contact-phone" name="phone" type="tel" inputMode="tel" maxLength={16} placeholder="+919876543210" autoComplete="tel" aria-invalid={!!formErrors.phone} aria-describedby={formErrors.phone ? 'contact-phone-error' : undefined} onChange={() => clearContactError('phone')}/>{formErrors.phone && <small className="field-error" id="contact-phone-error" role="alert">{formErrors.phone}</small>}</div></label>
          <label htmlFor="contact-email"><span>03 / EMAIL</span><div className="field-control"><input id="contact-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" aria-invalid={!!formErrors.email} aria-describedby={formErrors.email ? 'contact-email-error' : undefined} onChange={() => clearContactError('email')}/>{formErrors.email && <small className="field-error" id="contact-email-error" role="alert">{formErrors.email}</small>}</div></label>
          <label className="message-field" htmlFor="contact-message"><span>04 / MESSAGE</span><div className="field-control"><textarea id="contact-message" name="message" required placeholder="What are you working on?" rows={3} aria-invalid={!!formErrors.message} aria-describedby={formErrors.message ? 'contact-message-error' : undefined} onChange={() => clearContactError('message')}/>{formErrors.message && <small className="field-error" id="contact-message-error" role="alert">{formErrors.message}</small>}</div></label>
          <div className="form-bottom"><span aria-live="polite">{sent?'MESSAGE READY ? PLEASE EMAIL DIRECTLY':'NO TRACKING ? NO THIRD-PARTY SCRIPTS'}</span><button type="submit">{sent?'READY':'PREPARE MESSAGE'} <ArrowUpRight size={15}/></button></div>
          <p className="form-note">This prototype does not send messages yet. Use the email link to reach Akshar directly.</p>
        </form></div>}
      </motion.section>
    </AnimatePresence>

    <footer className="bottom-bar"><span className="footer-left"><span>© 2026</span><span className="footer-sep">/</span><span>AKSHAR RATANPARA</span></span><span className="footer-center"><i/> ENGINEERED WITH CURIOSITY</span><a className="github-link" href="https://github.com/Akshar85" target="_blank" rel="noreferrer"><Github size={15}/> GITHUB <ArrowUpRight size={13}/></a></footer>
    {active === 'home' && <div className="nav-hint">{menuOpen?'SELECT A DESTINATION':'NAVIGATE THE SIGNAL'} <span>·</span> <kbd>←</kbd><kbd>→</kbd></div>}
    <div className={`nav-wheel ${menuOpen?'is-open':''}`} role="navigation" aria-label="Section navigation" style={{ left: navPosition.x, top: navPosition.y }}>
      <div className="wheel-orbit"/>
      {sections.map((s,i)=>{const angle=(-150+i*60)*Math.PI/180; const x=Math.cos(angle)*58,y=Math.sin(angle)*58; const Icon=s.icon; return <button key={s.id} className={`wheel-item ${active===s.id?'selected':''}`} style={{'--x':`${x}px`,'--y':`${y}px`} as React.CSSProperties} onClick={()=>navigate(s.id)} aria-label={`Go to ${s.label}`} aria-current={active===s.id?'page':undefined} title={s.label}><Icon size={17}/><span>{s.index}</span></button>})}
      <button className="wheel-center" onPointerDown={beginNavDrag} onPointerMove={moveNavDrag} onPointerUp={endNavDrag} onPointerCancel={endNavDrag} onClick={()=>{if(skipNavClick.current){skipNavClick.current=false;return} const opening=!menuOpen; if(opening) setNavPosition(p=>clampNav(p.x,p.y,true)); setMenuOpen(opening)}} aria-label={menuOpen?'Close navigation. Drag to move':'Open navigation. Drag to move'} aria-expanded={menuOpen}>{menuOpen?<X size={22}/>:<><span className="center-core"><Orbit size={21}/></span><small>MENU</small></>}</button>
    </div>
    <div className="side-rail"><span>SCROLL / SELECT</span><span className="rail-line"/><span>{section.index}</span></div>
    <ParticleMorphLayer active={active} theme={theme} />
  </main></>
}

export default App

import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, AtSign, BriefcaseBusiness, Github, GraduationCap, House, Mail, Moon, Orbit, Sun, UserRound, Waypoints, X } from 'lucide-react'
import ParticleTitle from './components/ui/particle-title'

type Section = 'home' | 'about' | 'projects' | 'experience' | 'skills' | 'contact'
const sections: { id: Section; label: string; icon: typeof House; index: string }[] = [
  { id: 'home', label: 'Home', icon: House, index: '01' }, { id: 'about', label: 'About', icon: UserRound, index: '02' },
  { id: 'projects', label: 'Projects', icon: Waypoints, index: '03' }, { id: 'experience', label: 'Experience', icon: BriefcaseBusiness, index: '04' },
  { id: 'skills', label: 'Skills', icon: Orbit, index: '05' }, { id: 'contact', label: 'Contact', icon: AtSign, index: '06' },
]

const projects = [
  { n: '01', title: 'CYBRO', category: 'ROBOTICS · 2025', description: 'A six-wheel rover that translates hand gestures into movement, steering and robotic-arm control.', stack: 'Raspberry Pi / MediaPipe / UDP', image: '/projects/cybro.png', imageAlt: 'CYBRO six-wheel rover with robotic arm, camera, and project technology stack', url: 'https://github.com/Akshar85' },
  { n: '02', title: 'Gamma–Gamma DAQ', category: 'RESEARCH · 2025', description: 'Real-time coincidence spectrum acquisition and visualisation, built with the Physical Research Laboratory.', stack: 'C++ / POSIX SHM / Dash', image: '/projects/gamma-gamma-daq.png', imageAlt: 'Gamma Gamma data acquisition system with live X, Y, and Z signal plots', url: 'https://github.com/Akshar85' },
  { n: '03', title: '3D Music Visualiser', category: 'WEBGL · 2024', description: 'A browser based audio experience where frequency data animates custom 3D scenes in real time.', stack: 'Three.js / Web Audio / FFT', image: undefined, imageAlt: 'Abstract audio visualisation preview', url: 'https://github.com/Akshar85' },
]

function ProjectsShowcase() {
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [activeProject, setActiveProject] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!track || !pin) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const trackTop = track.getBoundingClientRect().top + window.scrollY - 100
        const scrollRange = Math.max(1, track.offsetHeight - pin.offsetHeight)
        const progress = Math.max(0, Math.min(1, (window.scrollY - trackTop) / scrollRange))
        setActiveProject(Math.round(progress * (projects.length - 1)))
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const jumpToProject = (index: number) => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!track || !pin) return
    const trackTop = track.getBoundingClientRect().top + window.scrollY - 100
    const scrollRange = Math.max(1, track.offsetHeight - pin.offsetHeight)
    window.scrollTo({ top: trackTop + scrollRange * (index / Math.max(1, projects.length - 1)), behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  const project = projects[activeProject]
  return <LoadedWords><div className="projects-track" ref={trackRef} style={{ '--project-count': projects.length } as React.CSSProperties}>
    <div className="project-pin" ref={pinRef}>
      <nav className="project-index" aria-label="Project slides">
        <div className="project-progress" aria-hidden="true"><span style={{ transform: `scaleY(${(activeProject + 1) / projects.length})` }}/></div>
        <div className="project-index-list">{projects.map((item, index) => <button key={item.n} className={`project-index-button ${index === activeProject ? 'is-active' : ''}`} onClick={() => jumpToProject(index)} aria-current={index === activeProject ? 'step' : undefined}><span>{item.n}</span><span>{item.title}</span></button>)}</div>
      </nav>
      <div className="project-feature">
        <AnimatePresence mode="wait" initial={false}>
          <motion.a key={project.n} className="project-feature-card" href={project.url} target="_blank" rel="noopener noreferrer" initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={reduceMotion ? undefined : { opacity: 0, y: -12, filter: 'blur(4px)' }} transition={{ duration: reduceMotion ? 0 : .34, ease: [.22, 1, .36, 1] }}>
            <div className="project-feature-meta"><span>{project.n} / {project.category}</span><span>SCROLL TO EXPLORE</span></div>
            <div className={`project-visual project-visual-${activeProject}`}>
              {project.image ? <img className="project-image" src={project.image} alt={project.imageAlt} /> : <div className="project-placeholder" aria-label={project.imageAlt}><span className="visual-orbit visual-orbit-one"/><span className="visual-orbit visual-orbit-two"/><span className="visual-core">{project.n}</span><div className="visual-bars">{Array.from({ length: 19 }, (_, i) => <i key={i} style={{ '--bar-height': `${18 + ((i * 29 + activeProject * 17) % 70)}%` } as React.CSSProperties}/>)}</div></div>}
              <span className="visual-label">{project.category}</span>
            </div>
            <div className="project-feature-copy"><h2>{project.title}</h2><p>{project.description}</p><div className="project-feature-bottom"><span>{project.stack}</span><span className="project-open-link">OPEN PROJECT <ArrowUpRight size={16}/></span></div></div>
          </motion.a>
        </AnimatePresence>
      </div>
    </div>
  </div></LoadedWords>
}

const skillGroups = [
  { name: 'SOFTWARE', skills: ['Python', 'Django', 'REST APIs', 'JavaScript', 'C / C++', 'Java'] },
  { name: 'PHYSICAL SYSTEMS', skills: ['Raspberry Pi', 'Arduino', 'GPIO / I2C', 'ROS 2', 'Motor control', 'Embedded Linux'] },
  { name: 'REAL TIME + VISION', skills: ['Multithreading', 'POSIX shared memory', 'UDP / TCP', 'OpenCV', 'MediaPipe', 'NumPy / FFT'] },
  { name: 'TOOLS', skills: ['Git', 'Three.js', 'Plotly / Dash', 'PyQt5', 'MySQL', 'AWS'] },
]

type ContactField = 'name' | 'phone' | 'email' | 'message'
type ContactValues = Record<ContactField, string>
type ContactErrors = Partial<Record<ContactField, string>>

function readSavedTheme(): 'dark' | 'light' {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem('akshar-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

const normalizeContactField = (field: ContactField, value: string) => {
  const trimmed = value.trim()
  return field === 'email' ? trimmed.replace(/\.+$/, '') : trimmed
}

function validateContactField(field: ContactField, rawValue: string): string | undefined {
  const value = normalizeContactField(field, rawValue)
  if (field === 'name') {
    if (!value) return 'Enter your name.'
    if (value.length < 2) return 'Name must be at least 2 characters.'
    if (value.length > 100) return 'Name must be 100 characters or fewer.'
    if (!/^[\p{L}\p{M} .’'-]+$/u.test(value)) return 'Use letters, spaces, hyphens, apostrophes, or periods only.'
  }
  if (field === 'phone' && value) {
    if (!/^\+?[\d\s()-]+$/.test(value)) return 'Use digits, spaces, hyphens, parentheses, and an optional leading +.'
    const digits = value.replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 15) return 'Enter 7–15 digits.'
    if (/^(\d)\1+$/.test(digits)) return 'Enter a phone number with more than one distinct digit.'
  }
  if (field === 'email') {
    if (!value) return 'Enter your email address.'
    if (value.length > 254) return 'Email must be 254 characters or fewer.'
    if (/\s/.test(value) || (value.match(/@/g) ?? []).length !== 1 || value.includes('..')) return 'Enter a valid email address.'
    const [local, domain] = value.split('@')
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || !domain?.includes('.')) return 'Enter a valid email address.'
    const labels = domain.split('.')
    if (labels.some(label => !label || label.length > 63 || !/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label))) return 'Enter a valid email address.'
  }
  if (field === 'message' && !value) return 'Add a short message.'
  return undefined
}

function SkillsParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const points = Array.from({ length: 340 }, (_, index) => {
      const y = 1 - (index / 339) * 2
      const radius = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = Math.PI * (3 - Math.sqrt(5)) * index
      return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius }
    })
    let frame = 0
    let pixelRatio = 1
    let width = 1
    let height = 1
    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, bounds.width)
      height = Math.max(1, bounds.height)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      if (reduced) draw(0)
    }
    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const rotation = reduced ? .4 : time * .00016
      const cosine = Math.cos(rotation)
      const sine = Math.sin(rotation)
      const radius = Math.min(width, height) * .43
      const light = document.documentElement.dataset.theme === 'light'
      const ink = light ? '16,16,16' : '255,253,249'
      const centerX = width / 2
      const centerY = height / 2
      const glow = ctx.createRadialGradient(centerX, centerY, radius * .12, centerX, centerY, radius * 1.12)
      glow.addColorStop(0, 'rgba(111,135,156,.12)')
      glow.addColorStop(1, 'rgba(111,135,156,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius * 1.12, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(111,135,156,.36)'
      ctx.lineWidth = .8
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.stroke()
      for (const point of points) {
        const x = point.x * cosine - point.z * sine
        const z = point.x * sine + point.z * cosine
        const perspective = 1.9 / (2.8 - z * .45)
        const px = centerX + x * radius * perspective
        const py = centerY + point.y * radius * perspective
        const alpha = .24 + ((z + 1) / 2) * .7
        ctx.fillStyle = `rgba(${ink},${alpha})`
        ctx.beginPath()
        ctx.arc(px, py, .55 + ((z + 1) / 2) * 1.05, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (!reduced) frame = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); observer.disconnect() }
  }, [])
  return <canvas ref={canvasRef} className="skills-sphere-canvas" aria-hidden="true" />
}

function SkillsOrbitSystem() {
  const orbitScales = [.32, .48, .64, .80]
  const orbitDurations = [38, 38, 38, 38]
  return <LoadedWords><div className="skills-orbit-scene">
    <div className="skills-orbit-system" aria-label="Four rotating skill orbits around a particle sphere">
      {skillGroups.map((group, orbitIndex) => <div key={group.name} className="skill-orbit-ring" role="group" aria-label={`${group.name}: ${group.skills.join(', ')}`} style={{ '--orbit-scale': orbitScales[orbitIndex], '--orbit-duration': `${orbitDurations[orbitIndex]}s` } as React.CSSProperties}>
        <span className="skill-orbit-name">{group.name}</span>
        <div className="skill-orbit-rotor">{group.skills.map((skill, skillIndex) => {
          const angle = (skillIndex * (360 / group.skills.length) + (orbitIndex % 2 ? 42 : 12)) % 360
          return <span key={skill} className="orbit-skill-anchor" style={{ '--orbit-angle': `${angle}deg` } as React.CSSProperties}><span className="orbit-skill-label"><span className="orbit-skill-counter">{skill}</span></span></span>
        })}</div>
      </div>)}
      <div className="skills-sphere-core"><SkillsParticleSphere /></div>
    </div>
    <p className="skills-orbit-caption">Software · physical systems · real-time vision · tools</p>
  </div></LoadedWords>
}

function LoadedWords({ children }: { children: React.ReactNode }) {
  const sequence = { current: 0 }
  const wrap = (nodes: React.ReactNode): React.ReactNode => Children.map(nodes, node => {
    if (typeof node === 'string' || typeof node === 'number') {
      return String(node).split(/(\s+)/).map((part, index) => {
        if (!part || /^\s+$/.test(part)) return part
        const order = sequence.current++
        return <span key={`word-${order}-${index}`} className="word-animate" style={{ animationDelay: `${250 + Math.min(order, 21) * 34}ms` }}>{part}</span>
      })
    }
    if (!isValidElement<{ children?: React.ReactNode }>(node) || node.props.children == null) return node
    return cloneElement(node, { children: wrap(node.props.children) })
  })
  return <>{wrap(children)}</>
}

function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion()
  const lineRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const line = lineRef.current
    if (!line || reduceMotion) return
    line.classList.add('is-pending')
    const rect = line.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const frame = requestAnimationFrame(() => line.classList.add('is-visible'))
      return () => cancelAnimationFrame(frame)
    }
  }, [reduceMotion])
  return <span className="reveal-line"><span ref={lineRef} className="reveal-line-text" style={{ transitionDelay: reduceMotion ? '0ms' : `${delay}s` }}>{children}</span></span>
}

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
    const portrait = new Image()
    portrait.src = '/akshar-portrait.png'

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
      if (!sourceCtx || !portrait.complete || portrait.naturalWidth === 0) return
      sourceCtx.fillStyle = '#000'
      sourceCtx.fillRect(0, 0, source.width, source.height)
      const w = source.width, h = source.height
      const scale = Math.min(w / portrait.naturalWidth, h / portrait.naturalHeight)
      const imageWidth = portrait.naturalWidth * scale
      const imageHeight = portrait.naturalHeight * scale
      sourceCtx.drawImage(portrait, (w - imageWidth) / 2, (h - imageHeight) / 2, imageWidth, imageHeight)

      const pixels = sourceCtx.getImageData(0, 0, source.width, source.height).data
      const step = 3.8
      let seed = 1337
      const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
      particles = []
      for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
        const index = (Math.floor(y) * w + Math.floor(x)) * 4
        const lum = .299 * pixels[index] + .587 * pixels[index + 1] + .114 * pixels[index + 2]
        // The source photo has a charcoal backdrop. Ignore it so the bust
        // silhouette and its facial/shirt detail become the live point cloud.
        if (lum < 46) continue
        const angle = random() * Math.PI * 2, radius = Math.sqrt(random())
        particles.push({ x, y, lum, radius: .55 + lum / 255 * 1.15, jx: (random() - .5) * step * 1.1, jy: (random() - .5) * step * 1.1, sx: Math.cos(angle) * w * .34 * radius, sy: Math.sin(angle) * h * .24 * radius + h * (.25 + random() * .75) * .38, phase: random() * Math.PI * 2, drift: 1 + random() * 5 })
      }
    }

    const draw = (time: number) => {
      const bounds = canvas.getBoundingClientRect()
      const width = bounds.width, height = bounds.height
      ctx.clearRect(0, 0, width, height)
      const pulse = reduced ? .025 : .045 + (Math.sin(time * .0007) + 1) * .018
      const jitterMix = Math.min(1, pulse * 1.1)
      const scatterMix = pulse * .18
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
    portrait.onload = () => { build(); if (reduced) draw(0) }
    if (reduced) draw(0)
    else raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); observer.disconnect(); portrait.onload = null }
  }, [theme])

  const pointAt = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true }
  }
  return <canvas className="portrait-canvas" ref={canvasRef} aria-label="Interactive particle bust portrait" role="img" onPointerMove={pointAt} onPointerDown={pointAt} onPointerLeave={() => { pointer.current.active = false }} onPointerUp={() => { pointer.current.active = false }} />
}

function App() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<Section>('home')
  const [theme, setTheme] = useState<'dark' | 'light'>(readSavedTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollRingsRef = useRef<HTMLDivElement>(null)
  const [navPosition, setNavPosition] = useState(() => ({ x: window.innerWidth / 2, y: window.innerHeight - 58 }))
  const navDrag = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number; moved: boolean } | null>(null)
  const skipNavClick = useRef(false)
  const [sent, setSent] = useState(false)
  const [contactValues, setContactValues] = useState<ContactValues>({ name: '', phone: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState<ContactErrors>({})
  const formValid = !validateContactField('name', contactValues.name) && !validateContactField('phone', contactValues.phone) && !validateContactField('email', contactValues.email) && !validateContactField('message', contactValues.message)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101010' : '#fffdf9')
    try { window.localStorage.setItem('akshar-theme', theme) } catch { /* Theme remains usable when browser storage is blocked. */ }
  }, [theme])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const radius = 210
    let pointer: { x: number; y: number } | null = null
    let frame = 0
    const reset = () => {
      pointer = null
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      document.querySelectorAll<HTMLButtonElement>('.app-shell button').forEach(button => button.style.setProperty('--button-proximity', '1'))
    }
    const update = () => {
      frame = 0
      if (!pointer) return
      document.querySelectorAll<HTMLButtonElement>('.app-shell button').forEach(button => {
        const rect = button.getBoundingClientRect()
        const distance = Math.hypot(pointer!.x - (rect.left + rect.width / 2), pointer!.y - (rect.top + rect.height / 2))
        const proximity = Math.max(0, 1 - distance / radius)
        button.style.setProperty('--button-proximity', (1 + proximity * .18).toFixed(3))
      })
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onPointerOut = (event: PointerEvent) => { if (!event.relatedTarget) reset() }
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerout', onPointerOut, { passive: true })
    window.addEventListener('blur', reset)
    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerout', onPointerOut)
      window.removeEventListener('blur', reset)
      reset()
    }
  }, [])
  const scrollToSection = (id: Section) => {
    const target = document.getElementById(`section-${id}`)
    if (!target) return
    const headerOffset = window.innerWidth <= 700 ? 66 : 82
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - headerOffset, behavior: reduceMotion ? 'instant' : 'smooth' })
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable="true"]')) return
      const i = sections.findIndex(s => s.id === active)
      const next = e.key === 'ArrowRight' ? sections[(i + 1) % sections.length] : e.key === 'ArrowLeft' ? sections[(i + sections.length - 1) % sections.length] : null
      if (next) scrollToSection(next.id)
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [active, reduceMotion])
  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll))
      const rings = scrollRingsRef.current
      if (rings) {
        rings.style.setProperty('--scroll-progress', progress.toFixed(4))
        rings.style.transform = reduceMotion ? 'translateY(-50%)' : `translateY(calc(-50% + ${(progress - .5) * 18}px))`
        rings.querySelectorAll<HTMLElement>('[data-ring]').forEach((ring, index) => {
          const direction = index % 2 ? -1 : 1
          const rotation = reduceMotion ? 0 : progress * 300 * direction
          const scale = reduceMotion ? 1 : 1 + Math.sin(progress * Math.PI) * .045
          ring.style.transform = `rotate(${rotation}deg) scale(${scale})`
        })
      }
      const marker = window.innerHeight * .34
      const visible = [...document.querySelectorAll<HTMLElement>('.scroll-section')].filter(node => node.getBoundingClientRect().top <= marker).at(-1)
      const id = visible?.dataset.section as Section | undefined
      if (id) setActive(id)
      document.querySelectorAll<HTMLElement>('.reveal-line-text.is-pending:not(.is-visible), .scroll-reveal-pending:not(.scroll-reveal-visible)').forEach(node => {
        const rect = node.getBoundingClientRect()
        if (rect.top < window.innerHeight * .94 && rect.bottom > 72) {
          if (node.classList.contains('reveal-line-text')) node.classList.add('is-visible')
          else node.classList.add('scroll-reveal-visible')
        }
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    if (reduceMotion) return
    const nodes = [...document.querySelectorAll<HTMLElement>('.journey-item, .about-foot, .experience-entry, .skill-group, .cert-strip, .contact-form')]
    const frames: number[] = []
    nodes.forEach(node => {
      node.classList.add('scroll-reveal-pending')
      const rect = node.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) frames.push(requestAnimationFrame(() => node.classList.add('scroll-reveal-visible')))
    })
    return () => { frames.forEach(cancelAnimationFrame) }
  }, [reduceMotion])
  const navigate = (id: Section) => { setMenuOpen(false); scrollToSection(id) }
  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalized = Object.fromEntries(Object.entries(contactValues).map(([field, value]) => [field, normalizeContactField(field as ContactField, value)])) as ContactValues
    const errors: ContactErrors = {
      name: validateContactField('name', normalized.name),
      phone: validateContactField('phone', normalized.phone),
      email: validateContactField('email', normalized.email),
      message: validateContactField('message', normalized.message),
    }
    setContactValues(normalized)
    setFormErrors(errors)
    const valid = !Object.values(errors).some(Boolean)
    setSent(valid)
  }
  const updateContactField = (field: ContactField, value: string) => {
    setContactValues(current => ({ ...current, [field]: value }))
    setFormErrors(current => ({ ...current, [field]: undefined }))
    setSent(false)
  }
  const blurContactField = (field: ContactField) => {
    const normalized = normalizeContactField(field, contactValues[field])
    setContactValues(current => ({ ...current, [field]: normalized }))
    setFormErrors(current => ({ ...current, [field]: validateContactField(field, normalized) }))
  }
  const clampNav = (x: number, y: number, expanded = menuOpen) => { const edge = expanded ? 100 : 90; return { x: Math.max(edge, Math.min(window.innerWidth - edge, x)), y: Math.max(edge, Math.min(window.innerHeight - edge, y)) } }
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
    <header className="topbar"><LoadedWords>
      <button className="identity" onClick={() => navigate('home')} aria-label="Go to home"><span className="identity-mark">A<span>.</span></span><span className="identity-copy"><b>AKSHAR RATANPARA</b><small>SOFTWARE ENGINEER · AHMEDABAD, IN</small></span></button>
      <div className="top-actions"><button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}<span>{theme === 'dark' ? 'LIGHT' : 'DARK'}</span></button></div>
    </LoadedWords></header>
    <div className="scroll-rings" ref={scrollRingsRef} aria-hidden="true"><span className="scroll-ring scroll-ring-outer" data-ring/><span className="scroll-ring scroll-ring-middle" data-ring/><span className="scroll-ring scroll-ring-inner" data-ring/></div>

    <section id="section-home" data-section="home" className="scroll-section stage stage-home">
      {active === 'home' && <ParticleTitle text="AKSHAR" className="particle-title"/>}
      <div className="hero-portrait"><div className="portrait-ring ring-one"/><div className="portrait-ring ring-two"/><PortraitParticles theme={theme}/><div className="portrait-crosshair">＋</div></div>
      <LoadedWords><div className="hero-copy"><div className="hero-role">SOFTWARE ENGINEER</div><h1><RevealLine>Building where</RevealLine><RevealLine delay={.08}>software meets <em>matter.</em></RevealLine></h1><p>I’m Akshar — a software developer drawn to the moment code leaves the screen and starts moving something real.</p><button className="text-link" onClick={() => navigate('about')}>FOLLOW THE SIGNAL <ArrowDownRight size={17}/></button></div></LoadedWords>
    </section>

    <section id="section-about" data-section="about" className="scroll-section stage stage-about">
      {active === 'about' && <ParticleTitle text="ABOUT" className="particle-title"/>}
      <LoadedWords><div className="content-panel about-panel"><div className="section-intro"><span className="eyebrow">A PATH OF CURIOSITY</span><h1><RevealLine>From first principles</RevealLine><RevealLine delay={.08}>to <em>physical systems.</em></RevealLine></h1><p>Computer Science graduate, software engineer, and lifelong tinkerer. I’m interested in what happens when thoughtful software meets the physical world.</p></div><div className="journey-line">
        {[['BEFORE 2019','01','CLASS X','Genius International School, Keshod, Junagadh','81.33%'],['2019 — 2021','02','CLASS XII · SCIENCE','Dev International School','80.92%'],['2021 — 2025','03','B.TECH · COMPUTER SCIENCE','Indus University, Ahmedabad','CGPA 8.48 / 10'],['FEB — MAY 2025','04','RESEARCH INTERN','Physical Research Laboratory','Real-time gamma–gamma DAQ'],['AUG 2025 — NOW','05','JUNIOR SOFTWARE DEVELOPER','Ingenious Minds Lab Solutions','Web applications · APIs · product UI']].map(x=><article className="journey-item" key={x[1]}><span className="journey-year">{x[0]}</span><span className="journey-node">{x[1]}</span><div><span className="eyebrow">{x[2]}</span><h3>{x[3]}</h3><p>{x[4]}</p></div></article>)}
      </div><div className="about-foot"><GraduationCap size={17}/><span>GATE 2025 QUALIFIED · SCORE 331</span><span className="slash">/</span><span>ENGLISH · HINDI · GUJARATI · GERMAN A2</span></div></div></LoadedWords>
    </section>

    <section id="section-projects" data-section="projects" className="scroll-section stage stage-projects">
      {active === 'projects' && <ParticleTitle text="PROJECTS" className="particle-title"/>}
      <LoadedWords><div className="content-panel projects-panel"><div className="section-intro"><span className="eyebrow">SELECTED BUILDS · 2024—25</span><h1><RevealLine>Curiosity,</RevealLine><RevealLine delay={.08}><em>made tangible.</em></RevealLine></h1><p>Systems that move, listen, visualise, or keep up when the data starts flowing.</p><a className="text-link" href="https://github.com/Akshar85" target="_blank" rel="noopener noreferrer">ALL REPOSITORIES <ArrowUpRight size={16}/></a></div><ProjectsShowcase/></div></LoadedWords>
    </section>

    <section id="section-experience" data-section="experience" className="scroll-section stage stage-experience">
      {active === 'experience' && <ParticleTitle text="EXPERIENCE" className="particle-title"/>}
      <LoadedWords><div className="content-panel experience-panel"><div className="section-intro"><span className="eyebrow">THE WORK SO FAR</span><h1><RevealLine>Learning by</RevealLine><RevealLine delay={.08}><em>making it work.</em></RevealLine></h1><p>From research instrumentation to responsive product interfaces, my work follows the question: how can this be more reliable, useful, and clear?</p></div><div className="experience-list"><article className="experience-entry"><div className="exp-date">08.2025 — PRESENT<span>AHMEDABAD, IN</span></div><div className="exp-marker"><span/></div><div className="exp-detail"><span className="eyebrow">01 / PROFESSIONAL</span><h3>Junior Software Developer</h3><h4>Ingenious Minds Lab Solutions Pvt. Ltd.</h4><p>Building and maintaining responsive web applications across frontend and backend. Implementing Django features and REST API integrations, refining interfaces, and debugging application behaviour in an Agile team.</p><div className="tags"><span>PYTHON</span><span>DJANGO</span><span>REST API</span><span>JAVASCRIPT</span><span>GIT</span></div></div></article><article className="experience-entry"><div className="exp-date">02.2025 — 05.2025<span>AHMEDABAD, IN</span></div><div className="exp-marker"><span/></div><div className="exp-detail"><span className="eyebrow">02 / RESEARCH</span><h3>Research Intern</h3><h4>Physical Research Laboratory · Geosciences Division</h4><p>Engineered a real-time coincidence gamma–gamma data acquisition and visualisation system. Built a C++ acquisition engine with interrupt-driven GPIO reads and POSIX shared memory, plus WebSocket controls and live Dash visualisation. Replaced a legacy setup, sustaining up to 60 kHz in experimental use.</p><div className="tags"><span>C++</span><span>RASPBERRY PI</span><span>POSIX SHM</span><span>PYTHON DASH</span><span>WEBSOCKETS</span></div></div></article></div></div></LoadedWords>
    </section>

    <section id="section-skills" data-section="skills" className="scroll-section stage stage-skills">
      {active === 'skills' && <ParticleTitle text="SKILLS" className="particle-title"/>}
      <LoadedWords><div className="content-panel skills-panel"><div className="section-intro"><span className="eyebrow">A TOOLKIT IN MOTION</span><h1><RevealLine>Across the</RevealLine><RevealLine delay={.08}><em>stack and circuit.</em></RevealLine></h1><p>Comfortable moving between an API, a thread, a sensor, and the interface that brings it together.</p></div><div className="skills-content"><SkillsOrbitSystem/><div className="cert-strip"><span className="eyebrow">CERTIFIED / LEARNING IN PUBLIC</span><p>AWS Academy Machine Learning Foundations <i/> AWS Cloud Computing <i/> Java Programming Masterclass <i/> Automate Everything with Python</p></div></div></div></LoadedWords>
    </section>

    <section id="section-contact" data-section="contact" className="scroll-section stage stage-contact">
      {active === 'contact' && <ParticleTitle text="CONTACT" className="particle-title"/>}
      <LoadedWords><div className="content-panel contact-panel"><div className="section-intro"><span className="eyebrow">OPEN CHANNEL</span><h1><RevealLine>Have a good</RevealLine><RevealLine delay={.08}><em>problem to solve?</em></RevealLine></h1><p>Let’s talk about software, robotics, or the interesting space between them.</p><div className="contact-direct"><a href="mailto:aksharratanapara@gmail.com"><Mail size={15}/> AKSHARRATANAPARA@GMAIL.COM <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/akshar85" target="_blank" rel="noreferrer"><AtSign size={15}/> LINKEDIN / AKSHAR85 <ArrowUpRight size={13}/></a></div></div><form className="contact-form" noValidate onSubmit={submitContact}>
        <div className="form-heading"><span className="form-pulse"/> MESSAGE TERMINAL <span>LOCAL ONLY ? 01</span></div>
        <label htmlFor="contact-name"><span>01 / YOUR NAME</span><div className="field-control"><input id="contact-name" name="name" required minLength={2} maxLength={100} placeholder="Name" autoComplete="name" value={contactValues.name} aria-invalid={!!formErrors.name} aria-describedby={formErrors.name ? 'contact-name-error' : undefined} onChange={event => updateContactField('name', event.target.value)} onBlur={() => blurContactField('name')}/>{formErrors.name && <small className="field-error" id="contact-name-error" role="alert">{formErrors.name}</small>}</div></label>
        <label htmlFor="contact-phone"><span>02 / PHONE · OPTIONAL</span><div className="field-control"><input id="contact-phone" name="phone" type="tel" inputMode="tel" maxLength={32} placeholder="+1 (555) 123-4567" autoComplete="tel" value={contactValues.phone} aria-invalid={!!formErrors.phone} aria-describedby={formErrors.phone ? 'contact-phone-error' : undefined} onChange={event => updateContactField('phone', event.target.value)} onBlur={() => blurContactField('phone')}/>{formErrors.phone && <small className="field-error" id="contact-phone-error" role="alert">{formErrors.phone}</small>}</div></label>
        <label htmlFor="contact-email"><span>03 / EMAIL</span><div className="field-control"><input id="contact-email" name="email" type="email" required maxLength={254} placeholder="you@example.com" autoComplete="email" value={contactValues.email} aria-invalid={!!formErrors.email} aria-describedby={formErrors.email ? 'contact-email-error' : undefined} onChange={event => updateContactField('email', event.target.value)} onBlur={() => blurContactField('email')}/>{formErrors.email && <small className="field-error" id="contact-email-error" role="alert">{formErrors.email}</small>}</div></label>
        <label className="message-field" htmlFor="contact-message"><span>04 / MESSAGE</span><div className="field-control"><textarea id="contact-message" name="message" required placeholder="What are you working on?" rows={3} value={contactValues.message} aria-invalid={!!formErrors.message} aria-describedby={formErrors.message ? 'contact-message-error' : undefined} onChange={event => updateContactField('message', event.target.value)} onBlur={() => blurContactField('message')}/>{formErrors.message && <small className="field-error" id="contact-message-error" role="alert">{formErrors.message}</small>}</div></label>
        <div className="form-bottom"><span aria-live="polite">{sent?'VALIDATION PASSED · USE EMAIL LINK TO SEND':'ALL REQUIRED FIELDS MUST BE VALID'}</span><button type="submit" disabled={!formValid}>PREPARE MESSAGE <ArrowUpRight size={15}/></button></div>
        {sent && <p className="form-success" role="status">Your details are valid. This portfolio currently has no message server; email Akshar directly using the link beside the form.</p>}
        <p className="form-note">This form validates in your browser and does not send or store messages.</p>
      </form></div></LoadedWords>
    </section>

    <LoadedWords><footer className="bottom-bar"><span className="footer-left"><span>© 2026</span><span className="footer-sep">/</span><span>AKSHAR RATANPARA</span></span><span className="footer-center"><i/> ENGINEERED WITH CURIOSITY</span><a className="github-link" href="https://github.com/Akshar85" target="_blank" rel="noopener noreferrer"><Github size={15}/> GITHUB <ArrowUpRight size={13}/></a></footer></LoadedWords>
    {active === 'home' && <LoadedWords><div className="nav-hint">{menuOpen?'SELECT A DESTINATION':'NAVIGATE THE SIGNAL'} <span>·</span> <kbd>←</kbd><kbd>→</kbd></div></LoadedWords>}
    <LoadedWords><div className={`nav-wheel ${menuOpen?'is-open':''}`} role="navigation" aria-label="Section navigation" style={{ left: navPosition.x, top: navPosition.y }}>
      <div className="wheel-orbit"/>
      {sections.map((s,i)=>{const angle=(-150+i*60)*Math.PI/180; const x=Math.cos(angle)*58,y=Math.sin(angle)*58; const Icon=s.icon; return <button key={s.id} className={`wheel-item ${active===s.id?'selected':''}`} style={{'--x':`${x}px`,'--y':`${y}px`} as React.CSSProperties} onClick={()=>navigate(s.id)} aria-label={`Go to ${s.label}`} aria-current={active===s.id?'page':undefined} title={s.label}><Icon size={17}/><span>{s.index}</span></button>})}
      <button className="wheel-center" onPointerDown={beginNavDrag} onPointerMove={moveNavDrag} onPointerUp={endNavDrag} onPointerCancel={endNavDrag} onClick={()=>{if(skipNavClick.current){skipNavClick.current=false;return} const opening=!menuOpen; if(opening) setNavPosition(p=>clampNav(p.x,p.y,true)); setMenuOpen(opening)}} aria-label={menuOpen?'Close navigation. Drag to move':'Open navigation. Drag to move'} aria-expanded={menuOpen}>{menuOpen?<X size={22}/>:<><span className="center-core"><Orbit size={21}/></span><small>MENU</small></>}</button>
    </div></LoadedWords>
  </main></>
}

export default App

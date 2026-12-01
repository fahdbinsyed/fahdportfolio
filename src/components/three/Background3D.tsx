import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { useMediaQuery, useReducedMotion } from '@/hooks/useReducedMotion'
import { useTheme } from '@/hooks/useTheme'

/* ------------------------------------------------------------------ */
/*  Shaders: an undulating field of soft points coloured with the     */
/*  brand gradient (left → right). All motion happens on the GPU.     */
/* ------------------------------------------------------------------ */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uHalfWidth;
  attribute float aRand;
  varying float vMix;
  varying float vFade;

  void main() {
    vec3 p = position;
    float t = uTime;
    p.y += sin(p.x * 0.42 + t * 0.55) * 0.45
         + cos(p.z * 0.55 + t * 0.40) * 0.38
         + sin((p.x + p.z) * 0.25 + t * 0.30) * 0.30;
    p.y += aRand * 0.08;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.7 + aRand * 0.8) * (8.0 / -mv.z);

    vMix = clamp(position.x / (uHalfWidth * 2.0) + 0.5, 0.0, 1.0);
    vFade = smoothstep(30.0, 5.0, -mv.z) * (0.45 + 0.55 * aRand);
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform float uOpacity;
  varying float vMix;
  varying float vFade;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = vMix < 0.5
      ? mix(uColor1, uColor2, vMix * 2.0)
      : mix(uColor2, uColor3, (vMix - 0.5) * 2.0);
    gl_FragColor = vec4(col, a * vFade * uOpacity);
    #include <colorspace_fragment>
  }
`

function readSceneVars() {
  const cs = getComputedStyle(document.documentElement)
  const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback
  return {
    c1: v('--scene-1', '#970578'),
    c2: v('--scene-2', '#233E91'),
    c3: v('--scene-3', '#3562E9'),
    opacity: parseFloat(v('--scene-opacity', '0.9')),
  }
}

function WaveField({ mobile, isDark }: { mobile: boolean; isDark: boolean }) {
  const group = useRef<THREE.Group>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const { invalidate } = useThree()

  const cols = mobile ? 70 : 130
  const rows = mobile ? 34 : 60
  const width = 36
  const depth = 22

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const positions = new Float32Array(cols * rows * 3)
    const rand = new Float32Array(cols * rows)
    let i = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jitter = 0.12
        positions[i * 3] = (c / (cols - 1) - 0.5) * width + (Math.random() - 0.5) * jitter
        positions[i * 3 + 1] = 0
        positions[i * 3 + 2] = (r / (rows - 1) - 0.75) * depth + (Math.random() - 0.5) * jitter
        rand[i] = Math.random()
        i++
      }
    }
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
    return g
  }, [cols, rows])

  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: mobile ? 3.2 : 2.6 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
      uHalfWidth: { value: width / 2 },
      uOpacity: { value: 1 },
      uColor1: { value: new THREE.Color('#970578') },
      uColor2: { value: new THREE.Color('#233E91') },
      uColor3: { value: new THREE.Color('#3562E9') },
    }),
    [mobile],
  )

  // Theme-aware colours, read live from CSS variables
  useEffect(() => {
    const vars = readSceneVars()
    uniforms.uColor1.value.set(vars.c1)
    uniforms.uColor2.value.set(vars.c2)
    uniforms.uColor3.value.set(vars.c3)
    uniforms.uOpacity.value = vars.opacity
    if (material.current) {
      material.current.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending
      material.current.needsUpdate = true
    }
    invalidate()
  }, [isDark, uniforms, invalidate])

  // Mouse parallax (canvas has pointer-events: none, so listen on window)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05)
    const g = group.current
    if (!g) return
    g.rotation.y += (pointer.current.x * 0.12 - g.rotation.y) * 0.03
    g.rotation.x += (-0.12 + pointer.current.y * 0.05 - g.rotation.x) * 0.03
  })

  return (
    <group ref={group} position={[0, -2.2, 0]}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
    </group>
  )
}

/**
 * Fixed R3F scene behind all content (z-index -1).
 * - pauses when the tab is hidden or the canvas leaves the viewport
 * - DPR capped at 1.5, lighter grid on mobile
 * - static CSS gradient when prefers-reduced-motion
 * - `dim` lowers it to 60% behind text-heavy sections
 */
export default function Background3D({ dim }: { dim: boolean }) {
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')
  const { theme } = useTheme()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)
  const [onScreen, setOnScreen] = useState(true)
  const [dpr, setDpr] = useState(1.5)

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setOnScreen(!!e?.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = tabVisible && onScreen

  return (
    <div
      ref={wrapRef}
      aria-hidden
      data-print-hide
      className="pointer-events-none fixed inset-0 transition-opacity duration-700 ease-out"
      style={{ zIndex: -1, opacity: dim ? 0.6 : 1 }}
    >
      <div className="static-scene absolute inset-0" />
      {!reduced && (
        <Canvas
          dpr={[1, mobile ? 1.25 : dpr]}
          frameloop={running ? 'always' : 'never'}
          camera={{ position: [0, 1.6, 9], fov: 55, near: 0.1, far: 60 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
          <WaveField mobile={mobile} isDark={theme === 'dark'} />
        </Canvas>
      )}
    </div>
  )
}

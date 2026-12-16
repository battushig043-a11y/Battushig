'use client'

import { useRef, useSyncExternalStore } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, RoundedBox, Sparkles } from '@react-three/drei'
import type { Group, Mesh } from 'three'

const PRIMARY = '#5b8cff'
const ACCENT = '#ffb547'
const CARD = '#e8ecf6'

function Core() {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.25
    ref.current.rotation.x += delta * 0.1
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshPhysicalMaterial color={PRIMARY} metalness={0.2} roughness={0.15} clearcoat={1} flatShading />
    </mesh>
  )
}

function Badge({ index, total, radius, color }: { index: number; total: number; radius: number; color: string }) {
  const angle = (index / total) * Math.PI * 2
  return (
    <group position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.35, Math.sin(angle) * radius]} rotation={[0, -angle, 0]}>
      <RoundedBox args={[0.42, 0.56, 0.04]} radius={0.04}>
        <meshStandardMaterial color={CARD} metalness={0.1} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.1, 0.025]}>
        <circleGeometry args={[0.09, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, -0.12, 0.025]}>
        <planeGeometry args={[0.26, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
}

function Ring({ count, radius, speed, tilt, color }: { count: number; radius: number; speed: number; tilt: number; color: string }) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed
  })
  return (
    <group rotation={[tilt, 0, 0]}>
      <group ref={ref}>
        {Array.from({ length: count }, (_, i) => (
          <Badge key={i} index={i} total={count} radius={radius} color={color} />
        ))}
      </group>
    </group>
  )
}

function subscribe() {
  return () => {}
}

let webglSupport: boolean | undefined

function detectWebGL() {
  if (webglSupport !== undefined) return webglSupport
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    webglSupport = Boolean(gl)
  } catch {
    webglSupport = false
  }
  return webglSupport
}

export function HeroScene() {
  const supported = useSyncExternalStore(subscribe, detectWebGL, () => false)
  if (!supported) return null
  return (
    <Canvas camera={{ position: [0, 1.2, 6.2], fov: 42 }} dpr={[1, 2]} aria-hidden="true">
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} />
      <pointLight position={[-4, -2, 2]} intensity={20} color={ACCENT} />
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
        <Core />
      </Float>
      <Ring count={8} radius={2.2} speed={0.22} tilt={0.18} color={PRIMARY} />
      <Ring count={12} radius={3.2} speed={-0.14} tilt={-0.12} color={ACCENT} />
      <Sparkles count={60} scale={8} size={2} speed={0.3} color={CARD} opacity={0.5} />
      <Environment preset="city" />
    </Canvas>
  )
}

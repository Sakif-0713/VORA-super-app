'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface ParticleBackgroundProps {
  isDark?: boolean;
}

function ParticleField({ isDark = true }: { isDark?: boolean }) {
  const ref = useRef<any>(null)

  // Generate random positions for 5000 particles
  const positions = useMemo(() => {
    const count = 5000
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={isDark ? "#00f7ff" : "#7000ff"}
          size={isDark ? 0.05 : 0.04}
          opacity={isDark ? 0.8 : 0.5}
          sizeAttenuation={true}
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </Points>
    </group>
  )
}

export function ParticleBackground({ isDark = true }: ParticleBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ParticleField isDark={isDark} />
      </Canvas>
    </div>
  )
}

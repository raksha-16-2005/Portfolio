"use client"

import { Canvas } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import * as THREE from "three"

function ParticleField() {
  const points = useRef<THREE.Points>(null)

  const particlesData = useMemo(() => {
    const count = 1000
    const positions = new Float32Array(count * 3)
    
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200
      positions[i + 1] = (Math.random() - 0.5) * 200
      positions[i + 2] = (Math.random() - 0.5) * 200
    }
    
    return positions
  }, [])

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particlesData, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.5} sizeAttenuation={true} color="#00D4FF" opacity={0.6} transparent />
    </points>
  )
}

export function ParticleBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 100], fov: 75 }}>
        <ParticleField />
      </Canvas>
    </div>
  )
}

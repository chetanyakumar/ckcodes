import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'

function NetworkGlobe() {
  const globeRef = useRef(null)
  const nodeGroupRef = useRef(null)

  const points = useMemo(() => {
    const nodes = []
    for (let i = 0; i < 34; i += 1) {
      const phi = Math.acos(-1 + (2 * i) / 34)
      const theta = Math.sqrt(34 * Math.PI) * phi
      nodes.push(new THREE.Vector3().setFromSphericalCoords(1.35, phi, theta))
    }
    return nodes
  }, [])

  const links = useMemo(() => {
    const edges = []
    for (let i = 0; i < points.length; i += 1) {
      const next = (i + 6) % points.length
      edges.push([points[i], points[next]])
    }
    return edges
  }, [points])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.18
      globeRef.current.rotation.x = Math.sin(t * 0.35) * 0.13
    }
    if (nodeGroupRef.current) {
      nodeGroupRef.current.rotation.y = -t * 0.24
    }
  })

  return (
    <Float speed={1.1} floatIntensity={0.5} rotationIntensity={0.2}>
      <group ref={globeRef}>
        <mesh>
          <icosahedronGeometry args={[1.25, 2]} />
          <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.5} />
        </mesh>

        <group ref={nodeGroupRef}>
          {points.map((point, idx) => (
            <mesh key={idx} position={point}>
              <sphereGeometry args={[0.03, 12, 12]} />
              <meshStandardMaterial color="#0ff" emissive="#0ff" emissiveIntensity={1.1} />
            </mesh>
          ))}
        </group>

        {links.map((edge, idx) => (
          <Line key={idx} points={edge} color="#00d4ff" lineWidth={1} transparent opacity={0.42} />
        ))}
      </group>
    </Float>
  )
}

export default function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[2.5, 2, 2.5]} intensity={1.6} color="#00d4ff" />
      <pointLight position={[-2.5, -2, 2]} intensity={1.2} color="#0ff" />
      <NetworkGlobe />
    </>
  )
}

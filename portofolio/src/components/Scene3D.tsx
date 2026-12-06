import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles } from '@react-three/drei'
import type { Group, Mesh } from 'three'

const BLUE = '#2ea0ff'
const SAND = '#d1bfa3'

interface OrbitingNodeProps {
  position: [number, number, number]
  color: string
  size: number
}

function OrbitingNode({ position, color, size }: OrbitingNodeProps) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} roughness={0.2} metalness={0.1} />
    </mesh>
  )
}

function CrystalCore() {
  const core = useRef<Mesh>(null)
  const cage = useRef<Mesh>(null)
  const ringGroup = useRef<Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (core.current) {
      core.current.rotation.y += delta * 0.35
      core.current.rotation.x = Math.sin(t * 0.35) * 0.22
    }
    if (cage.current) {
      cage.current.rotation.y -= delta * 0.14
      cage.current.rotation.z += delta * 0.06
    }
    if (ringGroup.current) {
      ringGroup.current.rotation.y += delta * 0.2
      ringGroup.current.rotation.x = Math.sin(t * 0.2) * 0.12
    }
  })

  const nodes = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const angle = (i / 7) * Math.PI * 2
        const radius = 1.9 + (i % 3) * 0.25
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle * 1.7) * 0.85, Math.sin(angle) * radius] as [
            number,
            number,
            number,
          ],
          color: i % 2 === 0 ? BLUE : SAND,
          size: i % 2 === 0 ? 0.055 : 0.04,
        }
      }),
    [],
  )

  return (
    <group>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color="#0062cc"
          emissive="#00a2ff"
          emissiveIntensity={0.55}
          metalness={0.85}
          roughness={0.18}
          flatShading
        />
      </mesh>

      <mesh ref={cage}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.26} />
      </mesh>

      <mesh scale={2.9}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#0080ff" transparent opacity={0.045} />
      </mesh>

      <group ref={ringGroup}>
        <mesh rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[1.85, 0.012, 12, 140]} />
          <meshStandardMaterial color={SAND} emissive={SAND} emissiveIntensity={0.7} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 1.65, 0.55, 0]}>
          <torusGeometry args={[2.18, 0.009, 12, 140]} />
          <meshStandardMaterial color={BLUE} emissive="#0080ff" emissiveIntensity={1.5} metalness={0.4} roughness={0.25} />
        </mesh>
        <mesh rotation={[0.35, Math.PI / 3, Math.PI / 2.6]}>
          <torusGeometry args={[2.5, 0.006, 12, 140]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1.2} transparent opacity={0.65} />
        </mesh>
      </group>

      {nodes.map((node, i) => (
        <OrbitingNode key={i} {...node} />
      ))}
    </group>
  )
}

export default function Scene3D() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.3, 6.4], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={2.4} color={BLUE} />
      <directionalLight position={[-5, -3, 4]} intensity={1.3} color="#f3ece1" />
      <pointLight position={[0, 0.5, 4]} intensity={16} color="#00d4ff" />

      <Float speed={1.5} rotationIntensity={0.65} floatIntensity={1.1}>
        <CrystalCore />
      </Float>

      <Sparkles count={90} scale={[8, 8, 8]} size={2.2} speed={0.35} opacity={0.5} color={BLUE} />
      <Sparkles count={40} scale={[6, 6, 6]} size={1.5} speed={0.22} opacity={0.38} color={SAND} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.7}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 3.6}
        maxPolarAngle={Math.PI / 1.65}
      />
    </Canvas>
  )
}

"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import type * as THREE from "three"

interface ComparisonHeatmapProps {
  selectedMetric: string
}

function HeatmapRing({ selectedMetric }: { selectedMetric: string }) {
  const meshRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  
  const heatmapData = useMemo(() => {
    const baseColors = {
      overall: [0.2, 0.8, 0.3, 0.9, 0.7, 0.4, 0.8, 0.6],
      shape: [0.9, 0.8, 0.7, 0.9, 0.8, 0.6, 0.7, 0.8],
      color: [0.8, 0.9, 0.6, 0.7, 0.8, 0.5, 0.9, 0.7],
      texture: [0.7, 0.6, 0.8, 0.5, 0.7, 0.9, 0.6, 0.8],
      dimensions: [0.9, 0.9, 0.8, 0.9, 0.8, 0.9, 0.8, 0.9],
      defects: [0.4, 0.8, 0.9, 0.6, 0.8, 0.7, 0.5, 0.8],
      material: [0.8, 0.9, 0.7, 0.8, 0.9, 0.6, 0.8, 0.7],
    }
    return baseColors[selectedMetric as keyof typeof baseColors] || baseColors.overall
  }, [selectedMetric])

  const getHeatmapColor = (intensity: number): [number, number, number] => {
    
    const red = Math.max(0, 1 - intensity)
    const green = Math.min(1, intensity)
    return [red, green, 0]
  }

  return (
    <group ref={meshRef}>
      {/* Main ring with heatmap coloring */}
      <mesh>
        <torusGeometry args={[2, 0.3, 8, 32]} />
        <meshStandardMaterial vertexColors metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Heatmap segments */}
      {heatmapData.map((intensity, index) => {
        const angle = (index / heatmapData.length) * Math.PI * 2
        const [r, g, b] = getHeatmapColor(intensity)

        return (
          <mesh key={index} position={[Math.cos(angle) * 2, 0, Math.sin(angle) * 2]} rotation={[0, angle, 0]}>
            <boxGeometry args={[0.4, 0.6, 0.2]} />
            <meshStandardMaterial color={[r, g, b]} metalness={0.1} roughness={0.3} transparent opacity={0.8} />
          </mesh>
        )
      })}

      {/* Center gem with dynamic coloring */}
      <mesh position={[0, 0.8, 0]}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial
          color={getHeatmapColor(heatmapData.reduce((a, b) => a + b) / heatmapData.length)}
          metalness={0.1}
          roughness={0}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  )
}

export default function ComparisonHeatmap({ selectedMetric }: ComparisonHeatmapProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas shadows camera={{ position: [0, 3, 6], fov: 50 }} className="bg-gradient-to-b from-gray-900 to-gray-700">
        <ambientLight intensity={0.3} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />

        <HeatmapRing selectedMetric={selectedMetric} />

        <Environment preset="night" />
        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} minDistance={4} maxDistance={12} />
      </Canvas>

      {/* Heatmap Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-sm">
        <p className="font-medium mb-2">Difference Intensity</p>
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <div className="w-4 h-4 bg-red-500 rounded"></div>
          </div>
          <div className="flex justify-between w-16 text-xs">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Current Metric Indicator */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
        <p className="font-medium capitalize">{selectedMetric.replace(/([A-Z])/g, " $1")} Analysis</p>
        <p className="text-xs opacity-80">Heatmap visualization</p>
      </div>
    </div>
  )
}

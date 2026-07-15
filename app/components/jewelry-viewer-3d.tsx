"use client"

import { useRef, useState, useEffect } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Html } from "@react-three/drei"
import { Loader2 } from "lucide-react"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import LoadingGame from "./loading-game"
import type * as THREE from "three"

interface JewelryViewer3DProps {
  isProcessing: boolean
  modelUrl?: string | null
  progress?: number
}

function Ring() {
  const meshRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  return (
    <group ref={meshRef}>
      {/* Ring band */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[2, 0.3, 16, 100]} />
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} envMapIntensity={1} />
      </mesh>

      {/* Diamond/Gem */}
      <mesh position={[0, 0.8, 0]}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial
          color="#E8F4FD"
          metalness={0.1}
          roughness={0}
          transparent
          opacity={0.9}
          envMapIntensity={2}
        />
      </mesh>

      {/* Prongs */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 2) * 0.3, 0.5, Math.sin((i * Math.PI) / 2) * 0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.6]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  )
}

function ProcessingOverlay({ progress = 0 }: { progress?: number }) {
  return (
    <Html center>
      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-3" />
        <p className="font-medium text-gray-900">Generating 3D Twin...</p>
        <p className="text-sm text-gray-600">Analyzing jewelry structure</p>
      </div>
    </Html>
  )
}

function ModelLoader({ url }: { url: string }) {
  const gltf = useLoader(GLTFLoader, url)
  const modelRef = useRef<THREE.Group>(null!)
  
  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })
  
  return (
    <primitive 
      ref={modelRef} 
      object={gltf.scene} 
      scale={2} 
      position={[0, 0, 0]} 
    />
  )
}

export default function JewelryViewer3D({ isProcessing, modelUrl = null, progress = 0 }: JewelryViewer3DProps) {
  const [showLoadingGame, setShowLoadingGame] = useState(false)
  
  useEffect(() => {
    
    if (isProcessing) {
      const timer = setTimeout(() => {
        setShowLoadingGame(true)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setShowLoadingGame(false)
    }
  }, [isProcessing])
  
  return (
    <div className="w-full h-full relative">
      <Canvas shadows camera={{ position: [0, 2, 8], fov: 50 }} className="bg-gradient-to-b from-gray-50 to-gray-100">
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        {!isProcessing && !modelUrl && <Ring />}
        {!isProcessing && modelUrl && <ModelLoader url={modelUrl} />}
        {isProcessing && !showLoadingGame && <ProcessingOverlay progress={progress} />}
        {isProcessing && showLoadingGame && <LoadingGame progress={progress} />}

        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />

        <Environment preset="studio" />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={!isProcessing}
          minDistance={5}
          maxDistance={15}
        />
      </Canvas>

      {!isProcessing && (
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
          <p className="font-medium">3D Twin Model</p>
          <p className="text-xs opacity-80">Drag to rotate • Scroll to zoom</p>
        </div>
      )}
    </div>
  )
}

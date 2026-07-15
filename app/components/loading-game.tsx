"use client"

import { useState, useEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Html } from "@react-three/drei"
import * as THREE from "three"

interface LoadingGameProps {
  progress: number
}

export function LoadingGame({ progress }: LoadingGameProps) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const [gameScore, setGameScore] = useState(0)
  const [jewelPosition, setJewelPosition] = useState({ x: 0, y: 0 })
  const [isCollecting, setIsCollecting] = useState(false)
  const frameCount = useRef(0)
  const direction = useRef({ x: 0.01, y: 0.015 })
  
  
  const handleJewelClick = () => {
    if (!isCollecting) {
      setIsCollecting(true)
      setGameScore(prev => prev + 1)
      
      setTimeout(() => {
        setIsCollecting(false)
        
        setJewelPosition({
          x: (Math.random() * 2 - 1) * 2,
          y: (Math.random() * 2 - 1) * 1.5
        })
        
        direction.current = {
          x: (Math.random() > 0.5 ? 1 : -1) * (0.005 + Math.random() * 0.01),
          y: (Math.random() > 0.5 ? 1 : -1) * (0.005 + Math.random() * 0.01)
        }
      }, 500)
    }
  }
  
  useFrame(() => {
    if (meshRef.current && !isCollecting) {
      frameCount.current += 1
      
      
      if (frameCount.current % 2 === 0) {
        
        if (jewelPosition.x > 2 || jewelPosition.x < -2) {
          direction.current.x *= -1
        }
        if (jewelPosition.y > 1.5 || jewelPosition.y < -1.5) {
          direction.current.y *= -1
        }
        
        
        setJewelPosition(prev => ({
          x: prev.x + direction.current.x,
          y: prev.y + direction.current.y
        }))
      }
      
      
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
    }
  })
  
  return (
    <>
      <group position={[jewelPosition.x, jewelPosition.y, 0]}>
        <mesh
          ref={meshRef}
          onClick={handleJewelClick}
          scale={isCollecting ? 1.5 : 1}
        >
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial 
            color={isCollecting ? "#FFD700" : "#64B5F6"}
            metalness={0.9} 
            roughness={0.1}
            emissive={isCollecting ? "#FFD700" : "#64B5F6"}
            emissiveIntensity={isCollecting ? 0.5 : 0.2}
          />
        </mesh>
        {isCollecting && (
          <mesh position={[0, 1, 0]}>
            <sprite scale={[0.5, 0.5, 0.5]}>
              <spriteMaterial 
                attach="material" 
                transparent={true} 
                color="#ffffff"
              />
            </sprite>
          </mesh>
        )}
      </group>
      
      <Html position={[0, -2, 0]} center>
        <div className="bg-black/80 text-white px-4 py-2 rounded-lg text-center">
          <p className="text-xl font-bold">Jewel Collector</p>
          <p className="text-sm">Score: {gameScore}</p>
          <div className="w-full bg-gray-700 h-2 mt-2 rounded-full">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs mt-1">3D Model: {progress}% complete</p>
        </div>
      </Html>
    </>
  )
}

export default LoadingGame

"use client"

import { useRef, useState, useEffect, Suspense } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Text, useGLTF } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { RotateCcw, Loader2 } from "lucide-react"
import type * as THREE from "three"

interface DualModelViewerProps {
  viewMode: "side-by-side" | "overlay" | "difference"
  modelUrl?: string | null
}

function Ring({
  position,
  color,
  opacity = 1,
  wireframe = false,
}: {
  position: [number, number, number]
  color: string
  opacity?: number
  wireframe?: boolean
}) {
  const meshRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <group ref={meshRef} position={position}>
      {/* Ring band */}
      <mesh>
        <torusGeometry args={[1.5, 0.25, 16, 100]} />
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          transparent={opacity < 1}
          opacity={opacity}
          wireframe={wireframe}
        />
      </mesh>

      {/* Diamond/Gem */}
      <mesh position={[0, 0.6, 0]}>
        <octahedronGeometry args={[0.3]} />
        <meshStandardMaterial
          color={wireframe ? color : "#E8F4FD"}
          metalness={0.1}
          roughness={0}
          transparent
          opacity={opacity * 0.9}
          wireframe={wireframe}
        />
      </mesh>

      {/* Prongs */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 2) * 0.22, 0.4, Math.sin((i * Math.PI) / 2) * 0.22]}>
          <cylinderGeometry args={[0.015, 0.015, 0.45]} />
          <meshStandardMaterial
            color={color}
            metalness={0.9}
            roughness={0.1}
            transparent={opacity < 1}
            opacity={opacity}
            wireframe={wireframe}
          />
        </mesh>
      ))}
    </group>
  )
}

function ModelLabels({ viewMode }: { viewMode: string }) {
  if (viewMode !== "side-by-side") return null

  return (
    <>
      <Text position={[-2.5, -2.5, 0]} fontSize={0.3} color="#374151" anchorX="center" anchorY="middle">
        Original Model
      </Text>
      <Text position={[2.5, -2.5, 0]} fontSize={0.3} color="#374151" anchorX="center" anchorY="middle">
        AI Generated Twin
      </Text>
    </>
  )
}

function ModelLoader({ url, position, wireframe = false, opacity = 1 }: { 
  url: string, 
  position: [number, number, number],
  wireframe?: boolean,
  opacity?: number
}) {
  const { scene: originalScene } = useGLTF(url)
  const groupRef = useRef<THREE.Group>(null!)
  const [scene, setScene] = useState<THREE.Group | null>(null)
  
  
  useEffect(() => {
    if (originalScene) {
      
      const clonedScene = originalScene.clone();
      
      
      clonedScene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          
          
          if (mesh.material) {
            try {
              
              if (Array.isArray(mesh.material)) {
                mesh.material = mesh.material.map(mat => {
                  const newMat = mat.clone();
                  if (newMat.type.includes('Material')) {
                    
                    if ('wireframe' in newMat) {
                      (newMat as any).wireframe = wireframe;
                    }
                    newMat.transparent = opacity < 1;
                    newMat.opacity = opacity;
                  }
                  return newMat;
                });
              } 
              
              else {
                const newMat = mesh.material.clone();
                if (newMat.type.includes('Material')) {
                  if ('wireframe' in newMat) {
                    (newMat as any).wireframe = wireframe;
                  }
                  newMat.transparent = opacity < 1;
                  newMat.opacity = opacity;
                }
                mesh.material = newMat;
              }
            } catch (error) {
              console.error("Error applying material properties:", error);
            }
          }
        }
      });
      
      setScene(clonedScene);
    }
  }, [originalScene, wireframe, opacity]);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  
  if (!scene) {
    return null;
  }
  
  return (
    <group ref={groupRef} position={position} scale={1.5}>
      <primitive object={scene} />
    </group>
  )
}

export default function DualModelViewer({ viewMode, modelUrl }: DualModelViewerProps) {
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 2, 8])

  const resetCamera = () => {
    setCameraPosition([0, 2, 8])
  }

  const renderModels = () => {
    switch (viewMode) {
      case "side-by-side":
        return (
          <>
            {modelUrl ? (
              <Suspense fallback={<Ring position={[-2.5, 0, 0]} color="#FFD700" />}>
                <ModelLoader url={modelUrl} position={[-2.5, 0, 0]} />
              </Suspense>
            ) : (
              <Ring position={[-2.5, 0, 0]} color="#FFD700" />
            )}
            
            {modelUrl ? (
              <Suspense fallback={<Ring position={[2.5, 0, 0]} color="#FFA500" />}>
                <ModelLoader url={modelUrl} position={[2.5, 0, 0]} />
              </Suspense>
            ) : (
              <Ring position={[2.5, 0, 0]} color="#FFA500" />
            )}
            
            <ModelLabels viewMode={viewMode} />
          </>
        )
      case "overlay":
        return (
          <>
            {modelUrl ? (
              <Suspense fallback={<Ring position={[0, 0, 0]} color="#FFD700" opacity={0.7} />}>
                <ModelLoader url={modelUrl} position={[0, 0, 0]} opacity={0.7} />
              </Suspense>
            ) : (
              <Ring position={[0, 0, 0]} color="#FFD700" opacity={0.7} />
            )}
            
            {modelUrl ? (
              <Suspense fallback={<Ring position={[0, 0, 0]} color="#FF6B6B" opacity={0.5} wireframe />}>
                <ModelLoader url={modelUrl} position={[0, 0, 0]} opacity={0.5} wireframe />
              </Suspense>
            ) : (
              <Ring position={[0, 0, 0]} color="#FF6B6B" opacity={0.5} wireframe />
            )}
          </>
        )
      case "difference":
        return (
          <>
            {modelUrl ? (
              <Suspense fallback={<Ring position={[0, 0, 0]} color="#FFD700" opacity={0.3} />}>
                <ModelLoader url={modelUrl} position={[0, 0, 0]} opacity={0.3} />
              </Suspense>
            ) : (
              <Ring position={[0, 0, 0]} color="#FFD700" opacity={0.3} />
            )}
            
            {modelUrl ? (
              <Suspense fallback={<Ring position={[0, 0, 0]} color="#FF4444" wireframe />}>
                <ModelLoader url={modelUrl} position={[0, 0, 0]} wireframe opacity={0.8} />
              </Suspense>
            ) : (
              <Ring position={[0, 0, 0]} color="#FF4444" wireframe />
            )}
          </>
        )
      default:
        return modelUrl ? (
          <Suspense fallback={<Ring position={[0, 0, 0]} color="#FFD700" />}>
            <ModelLoader url={modelUrl} position={[0, 0, 0]} />
          </Suspense>
        ) : (
          <Ring position={[0, 0, 0]} color="#FFD700" />
        )
    }
  }

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        camera={{ position: cameraPosition, fov: 50 }}
        className="bg-gradient-to-b from-gray-50 to-gray-100"
      >
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        {renderModels()}

        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={15} blur={2} far={4} />

        <Environment preset="studio" />
        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} minDistance={4} maxDistance={20} />
      </Canvas>

      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <Button variant="outline" size="sm" onClick={resetCamera}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {/* View Mode Indicator */}
      <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
        <p className="font-medium capitalize">{viewMode.replace("-", " ")} View</p>
        <p className="text-xs opacity-80">
          {viewMode === "side-by-side" && "Original vs AI Twin"}
          {viewMode === "overlay" && "Overlapped comparison"}
          {viewMode === "difference" && "Difference visualization"}
        </p>
      </div>

      {/* Difference Legend */}
      {viewMode === "difference" && (
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-sm">
          <p className="font-medium mb-2">Difference Map</p>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-xs">High difference</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span className="text-xs">Medium difference</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs">Low difference</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

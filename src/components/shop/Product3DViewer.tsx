"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, Center } from "@react-three/drei";
import { Suspense } from "react";

function FallbackBox() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#7000FF" wireframe />
    </mesh>
  );
}

export function Product3DViewer({ 
  modelUrl, 
  fallbackImage 
}: { 
  modelUrl?: string; 
  fallbackImage?: string 
}) {
  // If no 3D model, we show a cool spinning box representing the product in 3D space
  // In a real app, we would use useGLTF(modelUrl) here

  return (
    <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden bg-black/20 border border-white/5">
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-10">
        <span className="text-9xl font-display font-bold tracking-tighter mix-blend-overlay">3D</span>
      </div>
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5}>
            <Center>
               <FallbackBox />
            </Center>
          </Stage>
        </Suspense>
        <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} />
      </Canvas>
    </div>
  );
}

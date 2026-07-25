"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";

function CoinMesh({ isMining }: { isMining: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const vShape = useMemo(() => {
    const shape = new THREE.Shape();
    // Modern bold "V" shape outline
    shape.moveTo(-0.6, 0.8);      // Top-left
    shape.lineTo(-0.25, 0.8);     // Inner top-left
    shape.lineTo(0, 0.1);         // Inner bottom
    shape.lineTo(0.25, 0.8);      // Inner top-right
    shape.lineTo(0.6, 0.8);       // Top-right
    shape.lineTo(0.15, -0.8);     // Bottom-right
    shape.lineTo(-0.15, -0.8);    // Bottom-left
    shape.closePath();
    return shape;
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Constant rotation
    meshRef.current.rotation.y += delta * (isMining ? 1.5 : 0.4);
    
    // Floating effect if not using <Float />
    if (isMining) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group>
      {/* Outer Ring */}
      <mesh ref={meshRef}>
        <cylinderGeometry args={[2, 2, 0.3, 64]} />
        <meshStandardMaterial 
          color="#F5A623" 
          metalness={0.9} 
          roughness={0.1}
          emissive="#F5A623"
          emissiveIntensity={isMining ? 0.5 : 0.1}
        />
        
        {/* The "V" Logo on the coin */}
        <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <shapeGeometry args={[vShape]} />
          <meshStandardMaterial color="#000" metalness={1} roughness={0} />
        </mesh>
        
        <mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, Math.PI]}>
          <shapeGeometry args={[vShape]} />
          <meshStandardMaterial color="#000" metalness={1} roughness={0} />
        </mesh>
      </mesh>
      
      {/* Inner Glow Core */}
      {isMining && (
        <mesh scale={[1.8, 0.1, 1.8]}>
          <cylinderGeometry args={[1, 1, 1, 32]} />
          <meshStandardMaterial 
            color="#FFD700" 
            emissive="#FFD700" 
            emissiveIntensity={2} 
            transparent 
            opacity={0.3} 
          />
        </mesh>
      )}
    </group>
  );
}

export function VoraCoin({ isMining = false }: { isMining?: boolean }) {
  return (
    <div className="w-full h-full min-h-[300px]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <OrbitControls enableZoom={false} enablePan={false} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} color="#F5A623" intensity={1} />
        
        <Environment preset="city" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <CoinMesh isMining={isMining} />
        </Float>
      </Canvas>
    </div>
  );
}

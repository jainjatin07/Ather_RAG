import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface AIRouterOrbProps {
  activeRoute?: 'RAG' | 'GENERAL' | 'BLOCKED';
}

export const AIRouterOrb: React.FC<AIRouterOrbProps> = ({ activeRoute }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.15;
    }
    if (coreRef.current) {
      const targetColor = activeRoute === 'RAG'
        ? new THREE.Color('#00f2fe')
        : activeRoute === 'GENERAL'
        ? new THREE.Color('#a855f7')
        : activeRoute === 'BLOCKED'
        ? new THREE.Color('#ef4444')
        : new THREE.Color('#38bdf8');
      
      (coreRef.current.material as THREE.MeshStandardMaterial).color.lerp(targetColor, 0.1);
      (coreRef.current.material as THREE.MeshStandardMaterial).emissive.lerp(targetColor, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group position={[0, 0, 0]}>
        {/* Outer Translucent Glass Sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.4, 2]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.3}
            roughness={0.1}
            transmission={0.5}
          />
        </mesh>

        {/* Inner Glowing Core */}
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial
            color="#00f2fe"
            emissive="#00f2fe"
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
};

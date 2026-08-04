import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export const LLMCoreScene: React.FC = () => {
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.3;
      outerSphereRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.15;
    }
    if (innerCoreRef.current) {
      const scale = 1.0 + Math.sin(state.clock.getElapsedTime() * 2.0) * 0.08;
      innerCoreRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={[0, -5, -6]}>
      {/* Outer Sphere Frame */}
      <mesh ref={outerSphereRef}>
        <icosahedronGeometry args={[2.0, 3]} />
        <meshPhysicalMaterial
          color="#00f2fe"
          wireframe
          transparent
          opacity={0.35}
          roughness={0.1}
          transmission={0.6}
        />
      </mesh>

      {/* Inner Glowing AI Core */}
      <mesh ref={innerCoreRef}>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshStandardMaterial
          color="#7928ca"
          emissive="#7928ca"
          emissiveIntensity={0.9}
          roughness={0.2}
        />
      </mesh>

      <Html center position={[0, -2.5, 0]}>
        <div className="px-4 py-2 rounded-2xl bg-slate-950/90 border border-cyan-500/40 text-xs font-mono font-bold text-cyan-300 shadow-2xl text-center whitespace-nowrap">
          <div>CONTEXT-AWARE AI GENERATION CORE</div>
          <div className="text-[10px] text-slate-400 font-normal">Groq LLM Reasoning Engine</div>
        </div>
      </Html>
    </group>
  );
};

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useSystem } from '../../store/systemStore';

export const GuardrailBarrierScene: React.FC = () => {
  const barrierRef = useRef<THREE.Mesh>(null);
  const { guardrailStatus } = useSystem();

  useFrame((_, delta) => {
    if (barrierRef.current) {
      barrierRef.current.rotation.z += delta * 0.2;
      const targetColor = guardrailStatus === 'BLOCKED' ? new THREE.Color('#ef4444') : new THREE.Color('#10b981');
      (barrierRef.current.material as THREE.MeshStandardMaterial).color.lerp(targetColor, 0.1);
      (barrierRef.current.material as THREE.MeshStandardMaterial).emissive.lerp(targetColor, 0.1);
    }
  });

  return (
    <group position={[0, 0, -3.5]}>
      <mesh ref={barrierRef}>
        <cylinderGeometry args={[2.5, 2.5, 0.15, 6]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.7}
          transparent
          opacity={0.65}
          wireframe
        />
      </mesh>

      <Html center position={[0, 0, 0.2]}>
        <div className={`px-4 py-2 rounded-2xl border text-xs font-mono font-bold shadow-2xl backdrop-blur-md whitespace-nowrap ${
          guardrailStatus === 'BLOCKED'
            ? 'bg-red-950/90 border-red-500/50 text-red-300'
            : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-300'
        }`}>
          <div>INPUT GUARDRAIL VALIDATION</div>
          <div className="text-[10px] text-slate-300 font-normal">
            {guardrailStatus === 'BLOCKED' ? '🛑 REJECTED: Prompt Injection / Key Theft Attempt' : '✅ SAFE: Passed Security Audit'}
          </div>
        </div>
      </Html>
    </group>
  );
};

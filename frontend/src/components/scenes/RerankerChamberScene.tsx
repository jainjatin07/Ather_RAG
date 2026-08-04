import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export const RerankerChamberScene: React.FC = () => {
  const chamberRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (chamberRef.current) {
      chamberRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group position={[0, -3.5, -4.5]}>
      <mesh ref={chamberRef}>
        <torusGeometry args={[2.2, 0.12, 16, 32]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.8} wireframe />
      </mesh>

      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.6, 0.4, 0.08]} />
          <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.6, 0.4, 0.08]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[1.6, 0.4, 0.08]} />
          <meshStandardMaterial color="#64748b" transparent opacity={0.3} />
        </mesh>
      </group>

      <Html center position={[0, -1.8, 0]}>
        <div className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-purple-500/40 text-xs font-mono font-bold text-purple-300 shadow-2xl text-center whitespace-nowrap">
          <div>CROSS-ENCODER RERANKING CHAMBER</div>
          <div className="text-[9px] text-slate-400 font-normal">Filtered TOP_K=20 → FINAL_K=5 Context</div>
        </div>
      </Html>
    </group>
  );
};

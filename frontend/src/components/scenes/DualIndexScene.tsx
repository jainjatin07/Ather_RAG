import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export const DualIndexScene: React.FC = () => {
  const faissGroupRef = useRef<THREE.Group>(null);
  const bm25GroupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (faissGroupRef.current) {
      faissGroupRef.current.rotation.y += delta * 0.25;
    }
    if (bm25GroupRef.current) {
      bm25GroupRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <group position={[3.5, 0, -3]}>
      <group position={[-2.5, 0, 0]} ref={faissGroupRef}>
        <mesh>
          <sphereGeometry args={[1.8, 24, 24]} />
          <meshPhysicalMaterial
            color="#00f2fe"
            wireframe
            transparent
            opacity={0.35}
            roughness={0.1}
            transmission={0.5}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={0.8} />
        </mesh>

        <Html center position={[0, -2.2, 0]}>
          <div className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-cyan-500/40 text-xs font-mono font-bold text-cyan-300 shadow-2xl text-center whitespace-nowrap">
            <div>FAISS VECTOR SEARCH</div>
            <div className="text-[9px] text-slate-400 font-normal">Dense Semantic (1024 Dims)</div>
          </div>
        </Html>
      </group>

      <group position={[2.5, 0, 0]} ref={bm25GroupRef}>
        <mesh>
          <boxGeometry args={[2.5, 2.5, 2.5]} />
          <meshStandardMaterial
            color="#a855f7"
            wireframe
            transparent
            opacity={0.4}
            roughness={0.3}
          />
        </mesh>

        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.7} />
        </mesh>

        <Html center position={[0, -2.2, 0]}>
          <div className="px-3 py-1.5 rounded-xl bg-slate-950/90 border border-purple-500/40 text-xs font-mono font-bold text-purple-300 shadow-2xl text-center whitespace-nowrap">
            <div>BM25 KEYWORD SEARCH</div>
            <div className="text-[9px] text-slate-400 font-normal">Sparse Lexical Tokens</div>
          </div>
        </Html>
      </group>
    </group>
  );
};

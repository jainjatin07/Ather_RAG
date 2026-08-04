import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface LangGraphSceneProps {
  activeRoute?: 'RAG' | 'GENERAL' | 'BLOCKED';
}

export const LangGraphScene: React.FC<LangGraphSceneProps> = ({ activeRoute = 'RAG' }) => {
  const groupRef = useRef<THREE.Group>(null);
  const particleRef = useRef<THREE.Mesh>(null);

  const nodes = [
    { id: 'start', label: 'START', pos: [-4.5, 0, 0], type: 'start', color: '#00f2fe' },
    { id: 'guardrail', label: 'GUARDRAIL', pos: [-3.0, 0, 0], type: 'guardrail', color: '#10b981' },
    { id: 'classifier', label: 'CLASSIFIER', pos: [-1.2, 0, 0], type: 'classifier', color: '#7928ca' },
    { id: 'rewriter', label: 'QUERY REWRITER', pos: [0.5, 1.2, 0], type: 'rag', color: '#00f2fe' },
    { id: 'retriever', label: 'FAISS + BM25', pos: [2.2, 1.2, 0], type: 'rag', color: '#00f2fe' },
    { id: 'reranker', label: 'CROSS-ENCODER', pos: [3.8, 1.2, 0], type: 'rag', color: '#a855f7' },
    { id: 'general', label: 'GENERAL LLM', pos: [1.5, -1.4, 0], type: 'general', color: '#f59e0b' },
    { id: 'generation', label: 'CONSTRUCT & GENERATE', pos: [5.2, 0, 0], type: 'gen', color: '#rose-400' },
  ];

  useFrame((state) => {
    if (particleRef.current) {
      const time = state.clock.getElapsedTime() * 1.5;
      const progress = (time % 4) / 4;
      if (activeRoute === 'RAG') {
        particleRef.current.position.x = -4.5 + progress * 9.7;
        particleRef.current.position.y = progress > 0.3 && progress < 0.8 ? 1.2 : 0;
      } else {
        particleRef.current.position.x = -4.5 + progress * 9.7;
        particleRef.current.position.y = progress > 0.3 && progress < 0.8 ? -1.4 : 0;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* 3D Nodes */}
      {nodes.map((n) => {
        const isBypassed = activeRoute === 'GENERAL' && n.type === 'rag';
        return (
          <group key={n.id} position={n.pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={[1.2, 0.7, 0.2]} />
              <meshStandardMaterial
                color={isBypassed ? '#334155' : n.color}
                emissive={isBypassed ? '#1e293b' : n.color}
                emissiveIntensity={isBypassed ? 0.05 : 0.5}
                transparent
                opacity={isBypassed ? 0.3 : 0.9}
              />
            </mesh>
            <Html center position={[0, -0.6, 0.1]} distanceFactor={10}>
              <div className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold whitespace-nowrap shadow-md ${
                isBypassed
                  ? 'bg-slate-900/60 text-slate-500 border border-slate-800'
                  : 'bg-slate-950/90 text-slate-100 border border-white/10'
              }`}>
                {n.label} {isBypassed && '(SKIPPED)'}
              </div>
            </Html>
          </group>
        );
      })}

      {/* Traveling Query Particle */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={1.0} />
      </mesh>
    </group>
  );
};

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useSystem } from '../../store/systemStore';

export const LangGraphRouterScene: React.FC = () => {
  const routerNodeRef = useRef<THREE.Mesh>(null);
  const { activeRoute } = useSystem();

  useFrame((_, delta) => {
    if (routerNodeRef.current) {
      routerNodeRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group position={[0, -1, -5.5]}>
      {/* Central 3D Router Node */}
      <mesh ref={routerNodeRef}>
        <octahedronGeometry args={[1.5]} />
        <meshStandardMaterial
          color={activeRoute === 'RAG' ? '#00f2fe' : '#a855f7'}
          emissive={activeRoute === 'RAG' ? '#00f2fe' : '#a855f7'}
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>

      <Html center position={[0, -2.0, 0]}>
        <div className="px-4 py-2 rounded-2xl bg-slate-950/90 border border-purple-500/40 text-xs font-mono font-bold text-white shadow-2xl text-center whitespace-nowrap">
          <div>LANGGRAPH ROUTER</div>
          <div className="text-[10px] text-cyan-300 font-normal">
            ACTIVE PATH: {activeRoute === 'RAG' ? 'DOCUMENT GROUNDED RAG' : 'GENERAL WORLD LLM'}
          </div>
        </div>
      </Html>
    </group>
  );
};

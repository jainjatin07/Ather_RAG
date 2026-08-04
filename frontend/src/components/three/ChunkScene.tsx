import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface ChunkSceneProps {
  chunkSize?: number;
  chunkOverlap?: number;
}

export const ChunkScene: React.FC<ChunkSceneProps> = () => {
  const groupRef = useRef<THREE.Group>(null);

  const chunks = [
    { id: 'C01', pos: [-3.2, 0.4, 0], color: '#00f2fe', label: 'Chunk #01 (0 - 1600)' },
    { id: 'C02', pos: [-1.6, -0.2, 0.3], color: '#4facfe', label: 'Chunk #02 (1300 - 2900)' },
    { id: 'C03', pos: [0, 0.4, 0], color: '#7928ca', label: 'Chunk #03 (2600 - 4200)' },
    { id: 'C04', pos: [1.6, -0.2, 0.3], color: '#10b981', label: 'Chunk #04 (3900 - 5500)' },
    { id: 'C05', pos: [3.2, 0.4, 0], color: '#f59e0b', label: 'Chunk #05 (5200 - 6800)' },
  ];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {chunks.map((c, i) => (
        <group key={c.id} position={c.pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={[1.3, 1.8, 0.08]} />
            <meshStandardMaterial
              color={c.color}
              emissive={c.color}
              emissiveIntensity={0.3}
              roughness={0.3}
              metalness={0.8}
              transparent
              opacity={0.85}
            />
          </mesh>

          {i < chunks.length - 1 && (
            <mesh position={[0.7, 0, 0.05]}>
              <planeGeometry args={[0.3, 1.7]} />
              <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
            </mesh>
          )}

          <Html center position={[0, -1.2, 0.1]} distanceFactor={10}>
            <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[9px] font-mono font-bold text-slate-200 shadow-md whitespace-nowrap">
              {c.label}
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
};

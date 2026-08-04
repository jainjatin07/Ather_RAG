import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export const IngestionStructureScene: React.FC = () => {
  const slabRef = useRef<THREE.Mesh>(null);
  const chunksGroupRef = useRef<THREE.Group>(null);

  const chunks = [
    { id: 'c1', pos: [-2.5, 0.5, 0], color: '#00f2fe', label: 'CHUNK #01 (0-1600)' },
    { id: 'c2', pos: [-1.2, -0.2, 0.4], color: '#38bdf8', label: 'CHUNK #02 (1300-2900)' },
    { id: 'c3', pos: [0.1, 0.4, 0], color: '#a855f7', label: 'CHUNK #03 (2600-4200)' },
    { id: 'c4', pos: [1.4, -0.3, 0.4], color: '#10b981', label: 'CHUNK #04 (3900-5500)' },
  ];

  useFrame((state, delta) => {
    if (slabRef.current) {
      slabRef.current.rotation.y += delta * 0.4;
      slabRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.2) * 0.2;
    }
    if (chunksGroupRef.current) {
      chunksGroupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.15;
    }
  });

  return (
    <group position={[-2, 0, 0]}>
      {/* Computational Gateway Arch */}
      <mesh position={[0, 0, -2]}>
        <torusGeometry args={[3.2, 0.15, 16, 32]} />
        <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={0.6} wireframe />
      </mesh>

      {/* Floating Document 3D Slab */}
      <mesh ref={slabRef} position={[0, 0.5, 0]}>
        <boxGeometry args={[1.8, 2.4, 0.12]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.3}
          roughness={0.2}
          transmission={0.6}
        />
      </mesh>

      {/* Fragmenting Chunks */}
      <group ref={chunksGroupRef} position={[0, -1.2, 1]}>
        {chunks.map((c) => (
          <group key={c.id} position={c.pos as [number, number, number]}>
            <mesh>
              <boxGeometry args={[1.0, 1.3, 0.06]} />
              <meshStandardMaterial color={c.color} emissive={c.color} emissiveIntensity={0.4} transparent opacity={0.8} />
            </mesh>
            <Html center position={[0, -0.9, 0.1]}>
              <div className="px-2 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[9px] font-mono text-slate-200 shadow-md whitespace-nowrap">
                {c.label}
              </div>
            </Html>
          </group>
        ))}
      </group>
    </group>
  );
};

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';

interface KnowledgeCoreProps {
  hovered?: boolean;
}

export const KnowledgeCore: React.FC<KnowledgeCoreProps> = ({ hovered = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Floating labels specified by Section 1 requirement
  const labels = [
    { text: 'HYBRID SEARCH', pos: [-2.8, 1.8, 1.2], color: 'text-cyan-400' },
    { text: 'FAISS', pos: [2.6, 2.0, -1.0], color: 'text-blue-400' },
    { text: 'BM25', pos: [-2.5, -1.9, 1.0], color: 'text-emerald-400' },
    { text: 'RERANKING', pos: [2.7, -1.8, 0.8], color: 'text-purple-400' },
    { text: 'LANGGRAPH', pos: [0, 3.2, 0], color: 'text-indigo-400' },
    { text: 'MEMORY', pos: [0, -3.2, 0], color: 'text-amber-400' },
    { text: 'GUARDRAILS', pos: [-3.2, 0, -1.5], color: 'text-red-400' },
    { text: 'EMBEDDINGS', pos: [3.2, 0, 1.5], color: 'text-cyan-300' },
  ];

  // Particle positions inside sphere
  const particleCount = 180;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.8 * Math.cbrt(Math.random());
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.1;
    }
    if (sphereRef.current) {
      const scaleTarget = hovered ? 1.25 : 1.0;
      sphereRef.current.scale.lerp(new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget), 0.05);
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Transparent Outer Wireframe Sphere */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[2.2, 32, 32]} />
          <meshPhysicalMaterial
            color="#00f2fe"
            wireframe
            transparent
            opacity={0.25}
            roughness={0.1}
            transmission={0.6}
            thickness={0.5}
          />
        </mesh>

        {/* Inner Glowing Core */}
        <mesh>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial
            color="#7928ca"
            emissive="#7928ca"
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Neural Particles Cloud */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.06}
            color="#00f2fe"
            transparent
            opacity={0.85}
            sizeAttenuation
          />
        </points>

        {/* 3D Floating Labels around Core */}
        {labels.map((l, idx) => (
          <group key={idx} position={l.pos as [number, number, number]}>
            <Html center distanceFactor={12}>
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-white/10 backdrop-blur-md shadow-xl text-[10px] font-mono font-bold uppercase tracking-widest pointer-events-none whitespace-nowrap">
                <span className={l.color}>{l.text}</span>
              </div>
            </Html>
          </group>
        ))}
      </group>
    </Float>
  );
};

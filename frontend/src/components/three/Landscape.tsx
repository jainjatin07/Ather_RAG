import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LandscapeProps {
  documentCount?: number;
  activeRoute?: 'RAG' | 'GENERAL' | 'BLOCKED';
}

export const Landscape: React.FC<LandscapeProps> = ({
  documentCount = 0,
  activeRoute = undefined
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Generate grid plane vertices for gentle waves
  const { geometry } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(60, 60, 48, 48);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.2) * Math.cos(y * 0.2) * 0.8;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return { geometry: geo };
  }, []);

  // Generate scattered knowledge nodes on landscape
  const nodeCount = 40 + documentCount * 15;
  const nodePositions = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 45;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 45;
      pos[i * 3 + 2] = Math.random() * 1.5 + 0.2;
    }
    return pos;
  }, [nodeCount]);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime() * 0.3;
      const pos = meshRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = Math.sin(x * 0.2 + time) * Math.cos(y * 0.2 + time) * 0.6;
        pos.setZ(i, z);
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.z += 0.0008;
    }
  });

  return (
    <>
      <fog attach="fog" args={['#05070d', 10, 45]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 10, 5]} intensity={0.8} color="#00f2fe" />

      {/* Wireframe Terrain Grid Mesh */}
      <mesh
        ref={meshRef}
        geometry={geometry}
        rotation={[-Math.PI / 2.8, 0, 0]}
        position={[0, -4, -10]}
      >
        <meshStandardMaterial
          color="#0d1527"
          wireframe
          transparent
          opacity={0.35}
          roughness={0.8}
        />
      </mesh>

      {/* Glowing Knowledge Nodes Scattered Across Terrain */}
      <points ref={particlesRef} rotation={[-Math.PI / 2.8, 0, 0]} position={[0, -3.8, -10]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          color={activeRoute === 'RAG' ? '#00f2fe' : activeRoute === 'GENERAL' ? '#a855f7' : '#38bdf8'}
          transparent
          opacity={0.8}
        />
      </points>
    </>
  );
};

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const KnowledgeLandscapeScene: React.FC = () => {
  const terrainRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Digital Terrain Wireframe Plane
  const { geometry } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(80, 80, 60, 60);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.15) * Math.cos(y * 0.15) * 1.2;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return { geometry: geo };
  }, []);

  // Instanced Particle Data Points
  const particleCount = 250;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = Math.random() * 3 + 0.2;
    }
    return pos;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (terrainRef.current) {
      const time = state.clock.getElapsedTime() * 0.2;
      const pos = terrainRef.current.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = Math.sin(x * 0.15 + time) * Math.cos(y * 0.15 + time) * 1.0;
        pos.setZ(i, z);
      }
      terrainRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <group position={[0, -2, -5]}>
      {/* Dark Low-Poly Digital Terrain */}
      <mesh
        ref={terrainRef}
        geometry={geometry}
        rotation={[-Math.PI / 2.6, 0, 0]}
      >
        <meshStandardMaterial
          color="#0a1224"
          wireframe
          transparent
          opacity={0.3}
          roughness={0.8}
        />
      </mesh>

      {/* Monolithic Monolith Structure in Distance */}
      <mesh position={[0, 4, -20]}>
        <boxGeometry args={[6, 16, 6]} />
        <meshPhysicalMaterial
          color="#00f2fe"
          wireframe
          transparent
          opacity={0.25}
          roughness={0.1}
          transmission={0.4}
        />
      </mesh>

      {/* Floating Data Particles */}
      <points ref={particlesRef} rotation={[-Math.PI / 2.6, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.1} color="#00f2fe" transparent opacity={0.75} />
      </points>
    </group>
  );
};

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { PipelineStage, GuardrailStatus, QueryRoute } from '../../types/rag';

interface InteractiveScrollSceneProps {
  currentStage: PipelineStage;
  guardrailTestStatus?: GuardrailStatus;
  classifierTestRoute?: QueryRoute;
}

export const InteractiveScrollScene: React.FC<InteractiveScrollSceneProps> = ({
  currentStage,
  guardrailTestStatus = 'ALLOW',
  classifierTestRoute = 'RAG'
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  // Floating particles
  const particleCount = 120;
  const particlePositions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    // Smooth camera target positions for 3D scroll story
    const targetCameraPos = new THREE.Vector3(0, 0, 8);
    if (currentStage === 'INGEST') targetCameraPos.set(-2, 1, 7);
    else if (currentStage === 'GUARDRAIL') targetCameraPos.set(0, 0, 6.5);
    else if (currentStage === 'CLASSIFIER') targetCameraPos.set(2, -0.5, 7);
    else if (currentStage === 'HYBRID_RETRIEVAL') targetCameraPos.set(-1.5, 0, 7.5);
    else if (currentStage === 'CHAT') targetCameraPos.set(0, 0, 8.5);

    state.camera.position.lerp(targetCameraPos, 0.05);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }

    if (shieldRef.current) {
      const shieldColor = guardrailTestStatus === 'BLOCK' ? new THREE.Color('#ef4444') : new THREE.Color('#10b981');
      (shieldRef.current.material as THREE.MeshStandardMaterial).color.lerp(shieldColor, 0.1);
      (shieldRef.current.material as THREE.MeshStandardMaterial).emissive.lerp(shieldColor, 0.1);
    }

    if (prismRef.current) {
      const routeColor = classifierTestRoute === 'RAG' ? new THREE.Color('#00f2fe') : new THREE.Color('#a855f7');
      (prismRef.current.material as THREE.MeshStandardMaterial).color.lerp(routeColor, 0.1);
      (prismRef.current.material as THREE.MeshStandardMaterial).emissive.lerp(routeColor, 0.1);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2fe" />
      <pointLight position={[-10, -10, -10]} intensity={1.0} color="#7928ca" />

      <group ref={groupRef}>
        
        {/* Stage 1: HERO / Core Orb */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <mesh ref={coreRef} position={[0, 0, 0]}>
            <icosahedronGeometry args={[1.5, 2]} />
            <meshPhysicalMaterial
              color="#00f2fe"
              wireframe
              transparent
              opacity={0.35}
              roughness={0.1}
              transmission={0.6}
            />
          </mesh>
        </Float>

        {/* Inner Glowing Neural Core */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial
            color="#7928ca"
            emissive="#7928ca"
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Floating Particles Cloud */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.06} color="#00f2fe" transparent opacity={0.8} />
        </points>

        {/* Stage 3: GUARDRAIL 3D Shield Node */}
        {currentStage === 'GUARDRAIL' && (
          <group position={[0, 0, 1]}>
            <mesh ref={shieldRef}>
              <cylinderGeometry args={[1.8, 1.8, 0.1, 6]} />
              <meshStandardMaterial
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={0.6}
                transparent
                opacity={0.7}
              />
            </mesh>
            <Html center position={[0, 0, 0.2]}>
              <div className="px-3 py-1 rounded-xl bg-slate-950/90 border border-white/20 text-xs font-mono font-bold text-white shadow-2xl backdrop-blur-md whitespace-nowrap">
                {guardrailTestStatus === 'BLOCK' ? '🛡️ GUARDRAIL: BLOCKED (403)' : '🛡️ GUARDRAIL: ALLOWED (200)'}
              </div>
            </Html>
          </group>
        )}

        {/* Stage 4: CLASSIFIER 3D Routing Prism */}
        {currentStage === 'CLASSIFIER' && (
          <group position={[0, 0, 1]}>
            <mesh ref={prismRef}>
              <octahedronGeometry args={[1.6]} />
              <meshStandardMaterial
                color="#00f2fe"
                emissive="#00f2fe"
                emissiveIntensity={0.7}
                wireframe
              />
            </mesh>
            <Html center position={[0, -2, 0]}>
              <div className="px-3 py-1 rounded-xl bg-slate-950/90 border border-white/20 text-xs font-mono font-bold text-cyan-300 shadow-2xl backdrop-blur-md whitespace-nowrap">
                🧭 ROUTE DECISION: {classifierTestRoute}
              </div>
            </Html>
          </group>
        )}

      </group>
    </>
  );
};

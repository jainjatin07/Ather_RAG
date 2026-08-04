import React from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from './CameraRig';
import { EnvironmentLighting } from './EnvironmentLighting';
import { KnowledgeLandscapeScene } from '../scenes/KnowledgeLandscapeScene';
import { IngestionStructureScene } from '../scenes/IngestionStructureScene';
import { DualIndexScene } from '../scenes/DualIndexScene';
import { GuardrailBarrierScene } from '../scenes/GuardrailBarrierScene';
import { LangGraphRouterScene } from '../scenes/LangGraphRouterScene';
import { RerankerChamberScene } from '../scenes/RerankerChamberScene';
import { LLMCoreScene } from '../scenes/LLMCoreScene';

export const PersistentWorld: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 45 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#05070d']} />
        <CameraRig />
        <EnvironmentLighting />

        {/* Spatial 3D Scenes inside ONE persistent WebGL Canvas */}
        <KnowledgeLandscapeScene />
        <IngestionStructureScene />
        <DualIndexScene />
        <GuardrailBarrierScene />
        <LangGraphRouterScene />
        <RerankerChamberScene />
        <LLMCoreScene />
      </Canvas>
    </div>
  );
};

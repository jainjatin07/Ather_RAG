import React from 'react';
import { useSystem } from '../../store/systemStore';

export const EnvironmentLighting: React.FC = () => {
  const { activeRoute, guardrailStatus } = useSystem();

  const cyanIntensity = activeRoute === 'RAG' ? 2.2 : 0.8;
  const purpleIntensity = activeRoute === 'GENERAL' ? 2.5 : 0.8;
  const guardrailColor = guardrailStatus === 'BLOCKED' ? '#ef4444' : '#10b981';

  return (
    <>
      <fog attach="fog" args={['#05070d', 4, 30]} />
      <ambientLight intensity={0.35} />

      {/* Primary Luminous Lights */}
      <pointLight position={[10, 10, 10]} intensity={cyanIntensity} color="#00f2fe" />
      <pointLight position={[-10, -10, -5]} intensity={purpleIntensity} color="#a855f7" />
      <pointLight position={[0, 0, 2]} intensity={1.2} color={guardrailColor} />

      <directionalLight position={[0, 15, 5]} intensity={0.6} color="#ffffff" />
    </>
  );
};

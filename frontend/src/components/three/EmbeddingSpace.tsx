import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface VectorPoint {
  id: string;
  chunkId: string;
  doc: string;
  page: number;
  preview: string;
  pos: [number, number, number];
  color: string;
  similarity: number;
}

export const EmbeddingSpace: React.FC = () => {
  const pointsGroupRef = useRef<THREE.Group>(null);
  const [hoveredPoint, setHoveredPoint] = useState<VectorPoint | null>(null);

  const pointsData: VectorPoint[] = [
    { id: 'p1', chunkId: 'Chunk #42', doc: 'Academic_Portfolio.pdf', page: 12, preview: 'Final 8th semester CGPA: 9.42/10.0 with First Class Distinction.', pos: [-2.5, 1.2, -1.0], color: '#00f2fe', similarity: 0.97 },
    { id: 'p2', chunkId: 'Chunk #43', doc: 'Academic_Portfolio.pdf', page: 13, preview: 'Computer Engineering coursework in AI, Distributed Systems.', pos: [-2.8, 1.5, -0.8], color: '#00f2fe', similarity: 0.94 },
    { id: 'p3', chunkId: 'Chunk #18', doc: 'AQI_Project_Spec.pdf', page: 4, preview: 'AQI Machine Learning architecture built with XGBoost and LSTM.', pos: [2.2, -1.4, 1.8], color: '#7928ca', similarity: 0.42 },
    { id: 'p4', chunkId: 'Chunk #19', doc: 'AQI_Project_Spec.pdf', page: 5, preview: 'Environmental sensor IoT telemetry data preprocessing pipeline.', pos: [2.6, -1.1, 1.4], color: '#7928ca', similarity: 0.38 },
    { id: 'p5', chunkId: 'Chunk #09', doc: 'Attendance_Vision.pdf', page: 2, preview: 'Smart Attendance system with OpenCV & ResNet facial embeddings.', pos: [-0.5, 2.4, -2.0], color: '#10b981', similarity: 0.89 },
    { id: 'p6', chunkId: 'Chunk #10', doc: 'Attendance_Vision.pdf', page: 3, preview: 'Real-time student identification via deep metric learning.', pos: [-0.8, 2.1, -1.8], color: '#10b981', similarity: 0.86 },
    { id: 'p7', chunkId: 'Chunk #60', doc: 'ML_Fundamentals.docx', page: 1, preview: 'Introduction to gradient descent and loss function optimization.', pos: [3.0, 2.0, 2.5], color: '#f59e0b', similarity: 0.18 },
  ];

  const queryPoint = {
    pos: [-2.2, 1.4, -0.9] as [number, number, number],
    label: 'QUERY VECTOR: "8th semester CGPA"'
  };

  useFrame((state) => {
    if (pointsGroupRef.current) {
      pointsGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <>
      <OrbitControls enableZoom maxDistance={15} minDistance={3} autoRotate={false} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2fe" />

      <group ref={pointsGroupRef}>
        {/* Document Vector Points */}
        {pointsData.map((pt) => (
          <mesh
            key={pt.id}
            position={pt.pos}
            onPointerOver={(e) => { e.stopPropagation(); setHoveredPoint(pt); }}
            onPointerOut={() => setHoveredPoint(null)}
          >
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial
              color={pt.color}
              emissive={pt.color}
              emissiveIntensity={hoveredPoint?.id === pt.id ? 0.9 : 0.4}
            />
          </mesh>
        ))}

        {/* Incoming Query Vector Point (Red Pulsing) */}
        <mesh position={queryPoint.pos}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.9} />
        </mesh>

        {/* HTML Tooltip on Hover */}
        {hoveredPoint && (
          <Html position={hoveredPoint.pos} center distanceFactor={10}>
            <div className="p-3 rounded-xl bg-slate-950/95 border border-cyan-500/50 shadow-2xl backdrop-blur-md font-mono text-xs w-64 pointer-events-none space-y-1">
              <div className="flex items-center justify-between text-cyan-400 font-bold text-[11px]">
                <span>{hoveredPoint.chunkId}</span>
                <span className="text-emerald-400">Cos: {hoveredPoint.similarity.toFixed(2)}</span>
              </div>
              <div className="text-[10px] text-slate-400">Source: {hoveredPoint.doc} (Pg {hoveredPoint.page})</div>
              <p className="text-[11px] text-slate-200 line-clamp-2 mt-1 font-sans">
                "{hoveredPoint.preview}"
              </p>
            </div>
          </Html>
        )}
      </group>
    </>
  );
};

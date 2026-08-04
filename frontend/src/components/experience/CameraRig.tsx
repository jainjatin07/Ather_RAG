import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSystem } from '../../store/systemStore';

export const CameraRig: React.FC = () => {
  const { stageIndex } = useSystem();
  const targetLookAt = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  // 13 Camera Position Landmarks corresponding to 13 spatial scenes along the 3D scroll trajectory
  const landmarks: Array<{ pos: [number, number, number]; lookAt: [number, number, number] }> = [
    { pos: [0, 2, 10], lookAt: [0, 0, 0] },          // 01 Landscape
    { pos: [-3, 1, 6], lookAt: [-2, 0, 0] },         // 02 Ingestion
    { pos: [-1, 0, 4], lookAt: [0, 0, -2] },         // 03 Chunking & Embedding
    { pos: [4, 1.5, 5], lookAt: [3, 0, -3] },        // 04 Dual Index (FAISS vs BM25)
    { pos: [0, 0, 4.5], lookAt: [0, 0, -1] },        // 05 Query Entry
    { pos: [0, 0, 3], lookAt: [0, 0, -4] },          // 06 Input Guardrail Barrier
    { pos: [0, -1, 4], lookAt: [0, 0, -6] },         // 07 LangGraph Router
    { pos: [4, -2, 2], lookAt: [4, -2, -5] },        // 08 General LLM Path
    { pos: [-4, -2, 2], lookAt: [-4, -2, -5] },       // 09 RAG Dual Retrieval Stream
    { pos: [0, -3, 3], lookAt: [0, -3, -5] },        // 10 Cross-Encoder Reranker
    { pos: [0, -4, 3], lookAt: [0, -4, -6] },        // 11 Context Builder
    { pos: [0, -5, 4], lookAt: [0, -5, -7] },        // 12 Central AI Core
    { pos: [0, -6, 5], lookAt: [0, -6, -8] },        // 13 Grounded RAG Chat Studio
  ];

  useFrame((state) => {
    const current = landmarks[stageIndex] || landmarks[0];
    const targetPos = new THREE.Vector3(...current.pos);
    const targetLook = new THREE.Vector3(...current.lookAt);

    // Subtle mouse parallax
    const mouseX = (state.pointer.x * 0.4);
    const mouseY = (state.pointer.y * 0.3);
    targetPos.x += mouseX;
    targetPos.y += mouseY;

    // Smooth lerp interpolation to prevent nauseating camera cuts
    state.camera.position.lerp(targetPos, 0.04);
    targetLookAt.current.lerp(targetLook, 0.05);
    state.camera.lookAt(targetLookAt.current);
  });

  return null;
};

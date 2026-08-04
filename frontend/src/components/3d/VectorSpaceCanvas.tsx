import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RefreshCw } from 'lucide-react';

interface Point3D {
  id: string;
  x: number;
  y: number;
  z: number;
  label: string;
  doc: string;
  similarity: number;
  isQuery?: boolean;
}

export const VectorSpaceCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.003);

  useEffect(() => {
    if (!mountRef.current) return;
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 20, 50);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f2fe, 2, 100);
    pointLight.position.set(10, 20, 10);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x7928ca, 1.5, 100);
    pointLight2.position.set(-10, -20, -10);
    scene.add(pointLight2);

    const gridHelper = new THREE.GridHelper(80, 20, 0x00f2fe, 0x1e293b);
    gridHelper.position.y = -15;
    scene.add(gridHelper);

    const pointsGroup = new THREE.Group();
    scene.add(pointsGroup);

    const documentPoints: Point3D[] = [
      { id: '1', x: -12, y: 5, z: -8, label: 'Academic CGPA & Transcripts', doc: 'Academic_Portfolio.pdf', similarity: 0.94 },
      { id: '2', x: -14, y: 7, z: -5, label: '8th Semester Grades & Honors', doc: 'Academic_Portfolio.pdf', similarity: 0.91 },
      { id: '3', x: 15, y: -6, z: 10, label: 'AQI Machine Learning Model Architecture', doc: 'AQI_Project_Spec.pdf', similarity: 0.42 },
      { id: '4', x: 18, y: -4, z: 8, label: 'Environmental Sensors Data Pipeline', doc: 'AQI_Project_Spec.pdf', similarity: 0.38 },
      { id: '5', x: 2, y: 12, z: -15, label: 'Smart Attendance Computer Vision OpenCV', doc: 'Attendance_Vision.pdf', similarity: 0.88 },
      { id: '6', x: 4, y: 10, z: -12, label: 'Face Recognition ResNet Model', doc: 'Attendance_Vision.pdf', similarity: 0.85 },
      { id: '7', x: -8, y: -10, z: 12, label: 'LangGraph State Machine Router', doc: 'RAG_System_Architecture.pdf', similarity: 0.79 },
      { id: '8', x: -6, y: -12, z: 15, label: 'BM25 + FAISS Hybrid Retriever Code', doc: 'RAG_System_Architecture.pdf', similarity: 0.82 },
      { id: '9', x: 22, y: 15, z: -20, label: 'General Gradient Descent Optimization', doc: 'ML_Fundamentals.docx', similarity: 0.18 },
      { id: '10', x: 25, y: 18, z: -18, label: 'Neural Network Loss Functions', doc: 'ML_Fundamentals.docx', similarity: 0.12 },
    ];

    const queryPoint: Point3D = {
      id: 'query',
      x: -11,
      y: 6,
      z: -7,
      label: 'USER QUERY: "What was his 8th semester CGPA?"',
      doc: 'Incoming Vector Query',
      similarity: 1.0,
      isQuery: true
    };

    const sphereGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const queryGeo = new THREE.SphereGeometry(1.4, 32, 32);

    documentPoints.forEach((p) => {
      let color = 0x334155;
      if (p.similarity > 0.85) color = 0x00f2fe;
      else if (p.similarity > 0.70) color = 0x10b981;

      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: p.similarity > 0.85 ? 0.6 : 0.2,
        roughness: 0.3,
        metalness: 0.8,
      });

      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(p.x, p.y, p.z);
      mesh.userData = p;
      pointsGroup.add(mesh);
    });

    const queryMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 0.9,
      roughness: 0.1,
    });
    const queryMesh = new THREE.Mesh(queryGeo, queryMat);
    queryMesh.position.set(queryPoint.x, queryPoint.y, queryPoint.z);
    queryMesh.userData = queryPoint;
    pointsGroup.add(queryMesh);

    const lineMat = new THREE.LineDashedMaterial({
      color: 0x00f2fe,
      dashSize: 1,
      gapSize: 0.5,
      linewidth: 2,
    });

    documentPoints.filter(p => p.similarity > 0.8).forEach(p => {
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(queryPoint.x, queryPoint.y, queryPoint.z),
        new THREE.Vector3(p.x, p.y, p.z)
      ]);
      const line = new THREE.Line(lineGeo, lineMat);
      line.computeLineDistances();
      pointsGroup.add(line);
    });

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      pointsGroup.rotation.y += rotationSpeed;

      if (queryMesh) {
        const time = Date.now() * 0.004;
        const scale = 1 + Math.sin(time) * 0.15;
        queryMesh.scale.set(scale, scale, scale);
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [rotationSpeed]);

  return (
    <div className="relative w-full h-[450px] glass-panel rounded-2xl overflow-hidden border border-cyan-500/20">
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-3 bg-slate-950/80 px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md">
        <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 tracking-wider uppercase">FAISS 3D Vector Space</span>
          <p className="text-[11px] text-slate-400">High-dimensional embedding distance projection</p>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
        <button
          onClick={() => setRotationSpeed(prev => prev === 0 ? 0.003 : 0)}
          className="p-2 rounded-lg bg-slate-900/80 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all text-xs flex items-center space-x-1"
          title="Toggle Rotation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{rotationSpeed === 0 ? 'Rotate' : 'Pause'}</span>
        </button>
      </div>

      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 bg-slate-950/85 p-3 rounded-xl border border-white/10 backdrop-blur-md text-xs font-mono">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-slate-300">Query Vector</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
            <span className="text-slate-300">Top Semantic Match (Cosine {'>'} 0.85)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            <span className="text-slate-300">Candidate Vector</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-600"></span>
            <span className="text-slate-400">Low Relevance</span>
          </div>
        </div>
        <div className="text-[11px] text-cyan-400/90 font-mono">
          Index Metric: IndexFlatIP (Inner Product Similarity)
        </div>
      </div>
    </div>
  );
};

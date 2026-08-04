import { LatticeNav } from './components/lattice/LatticeNav';
import { LatticeHero } from './components/lattice/LatticeHero';
import { LatticePipeline } from './components/lattice/LatticePipeline';
import { LatticeRouting } from './components/lattice/LatticeRouting';
import { LatticeDocuments } from './components/lattice/LatticeDocuments';
import { LatticePlatform } from './components/lattice/LatticePlatform';
import { LatticeCreator } from './components/lattice/LatticeCreator';
import { LatticeCTA } from './components/lattice/LatticeCTA';
import { LatticeFooter } from './components/lattice/LatticeFooter';

export function App() {
  return (
    <div className="min-h-screen bg-[#F2F3F7] text-[#12131A] font-sans selection:bg-[#2E3597] selection:text-white">
      {/* Navbar */}
      <LatticeNav />

      {/* Hero with Prompt Command Bar */}
      <LatticeHero />

      {/* 6-Stage Pipeline Track */}
      <LatticePipeline />

      {/* LangGraph Routing Diagram */}
      <LatticeRouting />

      {/* Knowledge Base Document Manager (Upload & Delete from backend /data/) */}
      <LatticeDocuments />

      {/* Under the Hood Feature Grid */}
      <LatticePlatform />

      {/* Creator Showcase (Jatin Jain Bio & Contact) */}
      <LatticeCreator />

      {/* Benchmarks & Performance Metrics */}
      <LatticeCTA />

      {/* Footer */}
      <LatticeFooter />
    </div>
  );
}

export default App;

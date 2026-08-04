import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';

export const LatticeNav: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-[#F2F3F7]/90 backdrop-blur-md border-b border-[#DEE0E8] shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <a href="#top" className="flex items-center space-x-2.5 font-heading font-bold text-xl text-[#12131A]">
        <svg className="w-6 h-6 shrink-0" viewBox="0 0 26 26" fill="none">
          <path d="M13 1L24 7V19L13 25L2 19V7L13 1Z" stroke="#2E3597" strokeWidth="1.6" />
          <path d="M13 1V13M13 13L24 7M13 13L2 7M13 13V25" stroke="#0F7A80" strokeWidth="1.2" />
        </svg>
        <span>Ather RAG</span>
      </a>

      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#565A68]">
        <a href="#pipeline" className="hover:text-[#12131A] transition-colors">Pipeline</a>
        <a href="#routing" className="hover:text-[#12131A] transition-colors">Routing</a>
        <a href="#documents" className="hover:text-[#2E3597] transition-colors font-semibold">Documents</a>
        <a href="#platform" className="hover:text-[#12131A] transition-colors">Platform</a>
        <a href="#creator" className="hover:text-[#2E3597] transition-colors font-semibold">Creator Info</a>
      </div>

      <a
        href="#creator"
        className="px-5 py-2.5 rounded-full bg-[#2E3597] hover:bg-[#12131A] text-white text-sm font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5 flex items-center space-x-2"
      >
        <User className="w-4 h-4" />
        <span>Contact Jatin Jain</span>
      </a>
    </nav>
  );
};

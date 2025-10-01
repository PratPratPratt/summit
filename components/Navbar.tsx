'use client';

import { useState } from 'react';
import { Menu, X, Crown } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar bg-summit-blue/95 backdrop-blur-md text-summit-white sticky top-0 z-50 shadow-lg">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <button
            className="btn btn-ghost btn-circle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          {isMenuOpen && (
            <ul className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-summit-blue rounded-box w-52">
              <li><button onClick={() => scrollToSection('hero')} className="text-summit-white hover:bg-summit-blue/20">Home</button></li>
              <li><button onClick={() => scrollToSection('mission')} className="text-summit-white hover:bg-summit-blue/20">Mission</button></li>
              <li><button onClick={() => scrollToSection('councils')} className="text-summit-white hover:bg-summit-blue/20">Councils</button></li>
              <li><button onClick={() => scrollToSection('initiatives')} className="text-summit-white hover:bg-summit-blue/20">Initiatives</button></li>
            </ul>
          )}
        </div>
        <button onClick={() => scrollToSection('hero')} className="btn btn-ghost text-xl font-bold hover:text-summit-royal transition-colors">
          <img
            src="/logos/navbar-logo.png"
            alt="Summit Logo"
            className="h-10 w-10 mr-3 rounded-full object-contain"
          />
          Sixth Form Leadership Summit
        </button>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><button onClick={() => scrollToSection('hero')} className="btn btn-ghost text-summit-white hover:bg-summit-blue/20">Home</button></li>
          <li><button onClick={() => scrollToSection('mission')} className="btn btn-ghost text-summit-white hover:bg-summit-blue/20">Mission</button></li>
          <li><button onClick={() => scrollToSection('councils')} className="btn btn-ghost text-summit-white hover:bg-summit-blue/20">Councils</button></li>
          <li><button onClick={() => scrollToSection('initiatives')} className="btn btn-ghost text-summit-white hover:bg-summit-blue/20">Initiatives</button></li>
        </ul>
      </div>
      
      <div className="navbar-end">
        <span className="text-sm font-medium">2025-26</span>
      </div>
    </nav>
  );
}
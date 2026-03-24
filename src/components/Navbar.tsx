'use client';

import React, { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('light-theme');
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-[#050505]/80 backdrop-blur-xl border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleDarkMode}
          className="w-8 h-8 rounded-full border border-white hover:border-[#00FFC6] transition-all duration-300 flex items-center justify-center bg-black/40 shadow-lg group z-10"
          title="Toggle Dark Mode"
        >
          <div className="w-3 h-3 bg-[#00FFC6] rounded-full shadow-[0_0_10px_#00FFC6] group-hover:scale-110 transition-transform"></div>
        </button>
        <a 
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="text-white font-semibold text-sm tracking-widest uppercase drop-shadow-md cursor-pointer hover:text-[#00FFC6] transition-colors"
        >
          Shourya Dimri
        </a>
      </div>

      <div className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-white/70">
        <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className={`${activeSection === 'about' ? 'text-white' : 'text-white/70'} hover:text-[#00FFC6] transition-colors duration-300`}>About</a>
        <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className={`${activeSection === 'projects' ? 'text-white' : 'text-white/70'} hover:text-[#00FFC6] transition-colors duration-300`}>Projects</a>
        <a href="#experience" onClick={(e) => handleNavClick(e, 'experience')} className={`${activeSection === 'experience' ? 'text-white' : 'text-white/70'} hover:text-[#00FFC6] transition-colors duration-300`}>Experience</a>
        <a href="#certifications" onClick={(e) => handleNavClick(e, 'certifications')} className={`${activeSection === 'certifications' ? 'text-white' : 'text-white/70'} hover:text-[#00FFC6] transition-colors duration-300`}>Certifications</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className={`${activeSection === 'contact' ? 'text-white' : 'text-white/70'} hover:text-[#00FFC6] transition-colors duration-300`}>Contact</a>
      </div>

      <div className="flex items-center gap-4">
        <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="px-6 py-2.5 text-[10px] font-bold tracking-[0.25em] relative uppercase border border-white/20 text-[#ffffff] rounded-lg hover:border-[#00FFC6] hover:text-[#00FFC6] transition-all duration-300 overflow-hidden group bg-white/5 backdrop-blur-sm shadow-lg block">
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500/0 via-[#00FFC6]/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></span>
          <span className="relative">Resume</span>
        </a>
      </div>
    </nav>
  );
}

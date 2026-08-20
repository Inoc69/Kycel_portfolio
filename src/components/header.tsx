import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMenuOpen(false);

    const el = document.getElementById(targetId);
    if (!el) return;

    if (Math.abs(el.getBoundingClientRect().top) < 50) return;

    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full bg-[#F8EFE4] py-6 border-b border-[#73514C]/20 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-8 flex justify-between items-center relative">
        <h1 className="text-3xl font-black text-[#73514C] tracking-wider uppercase">
          KYCEL
        </h1>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50"
          aria-label="Toggle Navigation"
        >
          <span className={`block w-6 h-0.5 bg-[#73514C] transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-[#73514C] transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-[#73514C] transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row absolute md:relative top-full left-0 w-full md:w-auto bg-[#F8EFE4] md:bg-transparent border-b md:border-b-0 border-[#73514C]/20 py-4 md:py-0 px-8 md:px-0 space-y-4 md:space-y-0 md:space-x-8 text-[#73514C] font-extrabold text-lg shadow-md md:shadow-none`}
        >
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="hover:opacity-80 transition-opacity">
            Home
          </a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="hover:opacity-80 transition-opacity">
            About
          </a>
          <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="hover:opacity-80 transition-opacity">
            Skills
          </a>
        </nav>
      </div>
    </header>
  );
};
import React from 'react';

export const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();

    const el = document.getElementById(targetId);
    if (!el) return;

    if (Math.abs(el.getBoundingClientRect().top) < 50) return;

    el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#F8EFE4] border-t-2 border-[#73514C]">
      <div className="max-w-4xl mx-auto px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand & Social Links */}
        <div className="space-y-4">
          <h3 className="text-3xl font-extrabold text-[#73514C] uppercase tracking-wider">
            KYCEL
          </h3>
          <div className="flex items-center space-x-3">
            <a href="https://www.facebook.com/amawnatugka" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity block">
              <img src="/facebook.png" alt="Facebook" className="w-8 h-8 object-contain" />
            </a>
            <a href="https://www.instagram.com/itsofluffy1/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity block">
              <img src="/instagram.png" alt="Instagram" className="w-8 h-8 object-contain" />
            </a>
            <a href="https://github.com/Inoc69?tab=repositories" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity block">
              <img src="/github.png" alt="GitHub" className="w-8 h-8 object-contain" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <h4 className="text-xl font-black text-[#73514C] uppercase">NAVIGATION</h4>
          <ul className="space-y-1 text-[#73514C] font-medium text-sm">
            <li>
              <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="hover:underline">
                HOME
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="hover:underline">
                ABOUT
              </a>
            </li>
            <li>
              <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="hover:underline">
                SKILLS
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h4 className="text-xl font-black text-[#73514C] uppercase">CONTACT</h4>
          <div className="space-y-2 text-white text-xs">
            <a 
              href="mailto:johnkycelinoc1@gmail.com" 
              className="bg-[#73514C] px-4 py-2.5 rounded-xl shadow-md flex items-center space-x-3 hover:bg-[#5c403c] transition-colors block"
            >
              <img src="/email.png" alt="Email" className="w-5 h-5 object-contain" />
              <span>johnkycelinoc1@gmail.com</span>
            </a>
            <a 
              href="tel:+639674332044" 
              className="bg-[#73514C] px-4 py-2.5 rounded-xl shadow-md flex items-center space-x-3 hover:bg-[#5c403c] transition-colors block"
            >
              <img src="/phone.png" alt="Phone" className="w-5 h-5 object-contain" />
              <span>+63 967 433 2044</span>
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-[#73514C]/30 py-3 px-8 text-xs text-[#73514C] font-medium flex flex-col md:flex-row justify-between items-center max-w-4xl mx-auto space-y-2 md:space-y-0">
        <p>Copyright ® 2026 John Kycel Inoc. All rights reserved.</p>
        <p>Application Development</p>
      </div>
    </footer>
  );
};

export default Footer;
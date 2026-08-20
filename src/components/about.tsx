import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="w-full bg-[#F8EFE4] py-16 scroll-mt-10 border-t-2 border-[#73514C]">
      <div className="max-w-4xl mx-auto px-8 space-y-12">
        
        {/* ABOUT ME SECTION */}
        <div className="space-y-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-[#73514C] uppercase tracking-wide">
            ABOUT ME
          </h2>
          <div className="bg-[#73514C] text-[#F8EFE4] p-8 rounded-2xl shadow-lg text-left leading-relaxed text-lg font-medium">
            Hi, I'm John Kycel Inoc and I'm 20 years old and I live in Alegria Cordova Cebu. I'm a student at Cordova Public College and I'm in my 3rd year in college. I have a talent like dancing. That's what I'm really proud of because that's what I'm passionate about and that's what I'm good at. I also play online games on PC and mobile phones. If you want to know more about me, hire me.
          </div>
        </div>

        {/* EDUCATION SECTION */}
        <div className="space-y-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-[#73514C] uppercase tracking-wide">
            EDUCATION
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {/* Elementary */}
            <div className="bg-[#73514C] text-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">ELEMENTARY SCHOOL</h3>
                <p className="text-sm opacity-90">Alegria Elementary School</p>
              </div>
              <img src="/elem.png" alt="Elementary Logo" className="w-14 h-14 object-contain rounded-full bg-white p-1" />
            </div>

            {/* Junior High */}
            <div className="bg-[#73514C] text-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">JUNIOR HIGH SCHOOL</h3>
                <p className="text-sm opacity-90">Cordova Catholic Cooperative School</p>
              </div>
              <img src="/jhs.png" alt="JHS Logo" className="w-14 h-14 object-contain rounded-full bg-white p-1" />
            </div>

            {/* Senior High */}
            <div className="bg-[#73514C] text-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">SENIOR HIGH SCHOOL</h3>
                <p className="text-sm opacity-90">Cordova Catholic Cooperative School</p>
              </div>
              <img src="/shs.png" alt="SHS Logo" className="w-14 h-14 object-contain rounded-full bg-white p-1" />
            </div>

            {/* College */}
            <div className="bg-[#73514C] text-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase">COLLEGE</h3>
                <p className="text-sm opacity-90">Cordova Public College</p>
              </div>
              <img src="/cpc.png" alt="College Logo" className="w-14 h-14 object-contain rounded-full bg-white p-1" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
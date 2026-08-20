import React from 'react';

export const Home: React.FC = () => {
  return (
    <main id="home" className="w-full bg-[#F8EFE4] py-8 scroll-mt-10">
      <div className="max-w-4xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Content */}
        <div className="max-w-md space-y-6">
          <h1 className="text-5xl md:text-6xl font-black text-[#73514C] leading-tight tracking-tight uppercase">
            HI, <br />
            I AM KYCEL <br />
            IT STUDENT
          </h1>
          <p className="text-[#73514C] text-lg font-medium">
            A 3rd year college student in Cordova Public College
          </p>
          <div>
            <button className="bg-[#73514C] text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-[#5c403c] transition-all transform hover:-translate-y-0.5 uppercase tracking-wide">
              HIRE ME!
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-[300px] md:w-[350px] flex-shrink-0">
          <img
            src="/profile.png"
            alt="Kycel - IT Student"
            className="w-full h-auto object-cover rounded-sm shadow-sm"
          />
        </div>

      </div>
    </main>
  );
};
import React from 'react';

export const Skills: React.FC = () => {
  const tools = [
    { name: 'REACT', icon: '/react.png' },
    { name: 'JAVASCRIPT', icon: '/javascript.png' },
    { name: 'MYSQL', icon: '/mysql.png' },
    { name: 'TAILWIND CSS', icon: '/tailwind.png' },
    { name: 'NODE.JS', icon: '/nodejs.png' },
  ];

  return (
    <section id="skills" className="w-full bg-[#F8EFE4] py-16 scroll-mt-10 border-t-2 border-[#73514C]">
      <div className="max-w-4xl mx-auto px-8 space-y-8">
        <h2 className="text-4xl md:text-5xl font-black text-[#73514C] uppercase text-center tracking-wide">
          SKILLS
        </h2>

        <div className="space-y-6">
          <h3 className="text-2xl font-black text-[#73514C] uppercase">TOOLS</h3>

          <div className="flex flex-wrap gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-[#73514C] text-white px-5 py-3 rounded-2xl shadow-md flex items-center space-x-3"
              >
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1.5 flex-shrink-0">
                  <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold tracking-wider text-sm">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
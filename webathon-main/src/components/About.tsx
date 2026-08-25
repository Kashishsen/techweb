import React from 'react';
import { FEST_INFO } from '../data/mockData';
import { Code, Terminal, Gamepad2, Lightbulb, Award, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Code,
      title: "24H Hackathon",
      desc: "Turn ambitious concepts into deployable applications with 24-hour non-stop mentor guidance.",
      color: "text-[#080A14] border-[#E9E1D8] bg-white"
    },
    {
      icon: Terminal,
      title: "CTF Cyber Warfare",
      desc: "Crack ciphers, expose vulnerabilities, and conquer web exploits in Jeopardy security challenges.",
      color: "text-[#7C3AED] border-[#E9DDFF] bg-[#E9DDFF]/40"
    },
    {
      icon: Gamepad2,
      title: "Tactical Esports",
      desc: "Clutch victory on stage in high-intensity Valorant & competitive gaming tournaments.",
      color: "text-[#9B6CFF] border-purple-200 bg-purple-50/60"
    },
    {
      icon: Lightbulb,
      title: "Keynotes & Workshops",
      desc: "Learn directly from senior DeepMind AI architects, product leaders, and ethical hackers.",
      color: "text-emerald-700 border-emerald-200 bg-emerald-50/60"
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-[#FCFAF7] border-y border-[#E9E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
            ABOUT THE FESTIVAL
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
            What is <span className="text-[#7C3AED]">NIRVAN '26?</span>
          </h2>
          <p className="text-[#555765] font-sans text-base leading-relaxed font-medium">
            Organized annually at Graphic Era Hill University (GEHU Campus), NIRVAN is the flagship technical 
            convergence designed to bridge academic theory with real-world engineering excellence.
          </p>
        </div>

        {/* Bento Overview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-fest-card rounded-3xl p-8 space-y-6">
              <h3 className="text-2xl font-bold font-heading text-[#080A14] flex items-center gap-2.5">
                <Award className="w-6 h-6 text-[#7C3AED]" />
                Where Ideas Become Innovation
              </h3>
              <p className="text-[#555765] text-sm leading-relaxed font-sans font-medium">
                {FEST_INFO.name} brings together developers, innovators, designers, and technology enthusiasts for 
                two days of challenges, competitions, workshops, and collaboration. NIRVAN serves as an incubator for 
                groundbreaking student projects, developer networking, and talent discovery.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E9E1D8] text-xs text-[#080A14] font-semibold">
                {[
                  "₹1.5 Lakhs Total Cash Rewards",
                  "24-Hour Non-Stop Hackathon",
                  "Certificates for All Attendees",
                  "Top Tech Industry Mentorship",
                  "Live Stage Esports Finale",
                  "Free Swag & Goodies Kits"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E9E1D8] shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80"
                alt="NIRVAN Fest Energy"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A14] via-[#080A14]/40 to-transparent flex items-end p-6">
                <div>
                  <div className="text-xs font-mono text-[#E9DDFF] uppercase tracking-widest mb-1">NIRVAN HERITAGE</div>
                  <div className="text-lg font-bold font-heading text-white">Inspiring 2,000+ Young Engineers Annually</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid with 6-8px Hover Lift */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => soundFx.playHover()}
                className="glass-fest-card rounded-3xl p-6 space-y-4 hover:border-[#7C3AED]/40 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${p.color}`}>
                  <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="text-lg font-bold font-heading text-[#080A14] group-hover:text-[#7C3AED] transition-colors">
                  {p.title}
                </h4>
                <p className="text-xs text-[#555765] font-sans leading-relaxed font-medium">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

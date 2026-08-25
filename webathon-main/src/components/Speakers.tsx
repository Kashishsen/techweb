import React, { useState } from 'react';
import { MOCK_SPEAKERS } from '../data/mockData';
import type { Speaker } from '../types';
import { SpeakerModal } from './SpeakerModal';
import { UserCheck, Sparkles, ExternalLink } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Speakers: React.FC = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  return (
    <section id="speakers" className="py-20 relative bg-[#FCFAF7] border-y border-[#E9E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
            <UserCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
            VISIONARIES & MENTORS
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
            Guest <span className="text-[#7C3AED]">Speakers & Keynotes</span>
          </h2>
          <p className="text-[#555765] font-sans text-base font-medium">
            Learn from industry leaders, DeepMind AI researchers, product architects, and security experts.
          </p>
        </div>

        {/* Speaker Cards Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_SPEAKERS.map((sp) => (
            <div
              key={sp.id}
              onMouseEnter={() => soundFx.playHover()}
              className="glass-fest-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Photo Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={sp.image}
                  alt={sp.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A14] via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-md border border-[#E9E1D8] text-[#080A14] text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm font-mono">
                  <Sparkles className="w-3 h-3 text-[#7C3AED]" />
                  KEYNOTE
                </div>
              </div>

              {/* Speaker Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4 font-sans">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold font-heading text-[#080A14] group-hover:text-[#7C3AED] transition-colors">
                    {sp.name}
                  </h3>
                  <div className="text-xs font-mono text-[#7C3AED] font-bold">{sp.designation}</div>
                  <div className="text-[11px] font-mono text-[#555765] font-semibold">{sp.organization}</div>
                  <p className="text-xs text-[#555765] leading-relaxed pt-2 line-clamp-2 font-normal">
                    {sp.shortBio}
                  </p>
                </div>

                {/* Session Snippet Pill */}
                <div className="p-3 rounded-2xl bg-[#F7F3ED] border border-[#E9E1D8] text-[11px] font-mono text-[#080A14] font-semibold">
                  <span className="text-[#7C3AED] font-bold block truncate">Session:</span>
                  <span className="truncate block text-[#080A14]">{sp.sessionTopic}</span>
                </div>

                {/* View Profile Button */}
                <button
                  onClick={() => {
                    soundFx.playModalOpen();
                    setSelectedSpeaker(sp);
                  }}
                  className="w-full py-2.5 px-4 bg-[#F7F3ED] hover:bg-slate-200 border border-[#E9E1D8] text-[#080A14] font-semibold text-xs rounded-full transition-all flex items-center justify-center gap-2"
                >
                  View Profile
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Viewer */}
        <SpeakerModal
          speaker={selectedSpeaker}
          onClose={() => setSelectedSpeaker(null)}
        />

      </div>
    </section>
  );
};

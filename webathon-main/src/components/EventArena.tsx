import React, { useState } from 'react';
import { MOCK_EVENTS } from '../data/mockData';
import type { FestEvent, EventCategory } from '../types';
import { Search, Trophy, Calendar, Users, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface EventArenaProps {
  onSelectEvent: (event: FestEvent) => void;
  onRegisterEvent: (eventId: string) => void;
}

export const EventArena: React.FC<EventArenaProps> = ({ onSelectEvent, onRegisterEvent }) => {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { id: EventCategory; label: string }[] = [
    { id: 'all', label: 'All Arena Events' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'ctf', label: 'CTF Cyber' },
    { id: 'esports', label: 'Esports' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'treasure-hunt', label: 'Treasure Hunt' },
  ];

  const filteredEvents = MOCK_EVENTS.filter(evt => {
    const matchesCat = activeCategory === 'all' || evt.category === activeCategory;
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          evt.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          evt.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="events" className="py-20 relative bg-[#F1ECE5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            COMPETITION & ARENA
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
            Explore <span className="text-[#7C3AED]">Events & Challenges</span>
          </h2>
          <p className="text-[#555765] font-sans text-base font-medium">
            From 24-hour hackathons and cybersecurity CTFs to tactical gaming arenas and hands-on workshops.
          </p>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-3.5 rounded-3xl bg-white/90 backdrop-blur-2xl border border-[#E9E1D8] shadow-md">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`py-2 px-4 rounded-full border transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#080A14] border-[#080A14] text-white shadow-md'
                    : 'bg-white border-[#E9E1D8] text-[#080A14] hover:text-[#7C3AED] hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 text-xs font-sans">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E9E1D8] rounded-full py-2.5 pl-10 pr-4 text-[#080A14] placeholder-slate-400 focus:border-[#7C3AED] focus:outline-none transition-colors font-medium"
            />
          </div>
        </div>

        {/* Event Bento Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E9E1D8] text-slate-500 font-sans">
            <Filter className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-sm">No events match your current filter query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                onMouseEnter={() => soundFx.playHover()}
                className="glass-fest-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Integrated Image Composition */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A14] via-[#080A14]/20 to-transparent opacity-85" />
                  
                  {/* Integrated Category Pill */}
                  <span className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur-md border border-[#E9E1D8] text-[#080A14] text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                    {evt.category}
                  </span>

                  {/* Integrated Prize Badge */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1 bg-amber-500 border border-amber-400 text-[#080A14] text-xs font-bold rounded-full shadow-md font-mono">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{evt.prizePool}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 font-sans">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-heading text-[#080A14] group-hover:text-[#7C3AED] transition-colors">
                      {evt.title}
                    </h3>
                    <p className="text-xs font-mono text-[#7C3AED] font-bold">{evt.tagline}</p>
                    <p className="text-xs text-[#555765] leading-relaxed line-clamp-3 font-normal">
                      {evt.shortDescription}
                    </p>
                  </div>

                  {/* Metadata Bar */}
                  <div className="grid grid-cols-2 gap-2 py-3 border-y border-[#E9E1D8] font-mono text-[11px] text-[#555765] font-semibold">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#080A14]" />
                      <span className="truncate">{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <Users className="w-3.5 h-3.5 text-[#7C3AED]" />
                      <span>{evt.teamSize}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1 text-xs">
                    <button
                      onClick={() => {
                        soundFx.playModalOpen();
                        onSelectEvent(evt);
                      }}
                      className="flex-1 py-2.5 px-4 bg-[#F7F3ED] hover:bg-slate-200 border border-[#E9E1D8] text-[#080A14] font-semibold rounded-full transition-colors flex items-center justify-center gap-1"
                    >
                      Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playClick();
                        onRegisterEvent(evt.id);
                      }}
                      className="flex-1 py-2.5 px-4 bg-[#080A14] hover:bg-[#7C3AED] text-white font-semibold rounded-full shadow-md transition-all flex items-center justify-center gap-1"
                    >
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { MOCK_SCHEDULE } from '../data/mockData';
import { Calendar, Clock, MapPin, Bookmark, BookmarkCheck, Filter, User } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Schedule: React.FC = () => {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const toggleBookmark = (id: string) => {
    soundFx.playClick();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const categories = [
    { id: 'all', label: 'All Agenda' },
    { id: 'tech', label: 'Tech & Code' },
    { id: 'design', label: 'Design & UX' },
    { id: 'esports', label: 'Esports' },
    { id: 'workshop', label: 'Workshops' },
  ];

  const filteredSchedule = MOCK_SCHEDULE.filter(item => {
    const matchesDay = item.day === activeDay;
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    return matchesDay && matchesCat;
  });

  return (
    <section id="schedule" className="py-24 relative bg-[#F7F3EE] border-y border-[#E7E1DA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E1DA] shadow-sm text-[#6D28D9] text-xs font-semibold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-[#6D28D9]" />
            TIMELINE & AGENDA
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080B18] tracking-tight">
            Festival <span className="text-[#6D28D9]">Schedule</span>
          </h2>
          <p className="text-[#080B18]/70 font-sans text-base font-medium">
            Plan your 2-day itinerary at GEHU Campus. Filter by day and technical tracks.
          </p>
        </div>

        {/* Day Toggle & Category Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-4 rounded-3xl bg-white/90 backdrop-blur-2xl border border-[#E7E1DA] shadow-md">
          
          {/* Day 1 / Day 2 Tabs */}
          <div className="flex items-center gap-3 w-full md:w-auto text-xs font-semibold">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveDay('day1');
              }}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 py-3 px-6 rounded-full border transition-all ${
                activeDay === 'day1'
                  ? 'bg-[#080B18] border-[#080B18] text-white shadow-md'
                  : 'bg-white border-[#E7E1DA] text-[#080B18] hover:text-[#6D28D9]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              DAY 1 • OCT 12
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveDay('day2');
              }}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 py-3 px-6 rounded-full border transition-all ${
                activeDay === 'day2'
                  ? 'bg-[#080B18] border-[#080B18] text-white shadow-md'
                  : 'bg-white border-[#E7E1DA] text-[#080B18] hover:text-[#6D28D9]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              DAY 2 • OCT 13
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`py-2 px-3.5 rounded-full border transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#E9D5FF] border-[#6D28D9]/30 text-[#6D28D9] font-bold'
                    : 'bg-white border-[#E7E1DA] text-[#080B18]/70 hover:text-[#080B18]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Grid */}
        {filteredSchedule.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E7E1DA] text-slate-500 font-sans">
            <Filter className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            No agenda items match this day and category filter.
          </div>
        ) : (
          <div className="relative border-l-2 border-[#E7E1DA] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-6">
            {filteredSchedule.map((item) => {
              const isBookmarked = bookmarkedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`relative glass-fest-card rounded-3xl p-6 transition-all duration-300 ${
                    item.highlight
                      ? 'border-[#6D28D9]/40 shadow-xl'
                      : 'hover:border-slate-300'
                  }`}
                >
                  {/* Indicator Dot */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[47px] top-6 w-4 h-4 rounded-full border-2 border-white transition-colors ${
                      item.highlight ? 'bg-[#6D28D9] shadow-md' : 'bg-slate-400'
                    }`}
                  />

                  {/* Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#E7E1DA]">
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E7E1DA] text-[#080B18] font-bold rounded-full">
                        <Clock className="w-3.5 h-3.5 text-[#6D28D9]" />
                        {item.time}
                      </span>
                      <span className="flex items-center gap-1.5 text-[#080B18] font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-[#6D28D9]" />
                        {item.venue}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E7E1DA] text-[#080B18]/70 uppercase text-[10px] font-bold">
                        {item.category}
                      </span>

                      {/* Bookmark */}
                      <button
                        onClick={() => toggleBookmark(item.id)}
                        className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors ${
                          isBookmarked ? 'text-[#6D28D9]' : 'text-slate-400 hover:text-slate-700'
                        }`}
                        title={isBookmarked ? "Bookmarked" : "Bookmark Session"}
                      >
                        {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 font-sans">
                    <h3 className="text-xl font-bold font-heading text-[#080B18]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#080B18]/70 leading-relaxed font-normal">
                      {item.description}
                    </p>

                    {item.speaker && (
                      <div className="flex items-center gap-2 pt-2 text-xs font-mono text-[#6D28D9] font-bold">
                        <User className="w-3.5 h-3.5" />
                        <span>Speaker / Host: {item.speaker}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

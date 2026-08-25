import React, { useState } from 'react';
import { MOCK_GALLERY } from '../data/mockData';
import { Camera, ChevronLeft, ChevronRight, X, Maximize2, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Gallery: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => {
    soundFx.playModalOpen();
    setSelectedIdx(idx);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundFx.playClick();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % MOCK_GALLERY.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundFx.playClick();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + MOCK_GALLERY.length) % MOCK_GALLERY.length);
    }
  };

  const currentItem = selectedIdx !== null ? MOCK_GALLERY[selectedIdx] : null;

  return (
    <section id="gallery" className="py-20 relative bg-[#F1ECE5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
              <Camera className="w-3.5 h-3.5 text-[#7C3AED]" />
              EDITORIAL GALLERY
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
              NIRVAN <span className="text-[#7C3AED]">Through The Years</span>
            </h2>
            <p className="text-[#555765] font-sans text-sm font-medium">
              Relive past hackathon midnight sprints, robotics battles, esports finals, and keynotes.
            </p>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center gap-3 bg-white border border-[#E9E1D8] p-2 rounded-full font-mono text-xs text-[#080A14] shadow-sm">
            <span className="px-3 text-[11px] font-bold">GALLERY CONTROLS</span>
            <button
              onClick={() => {
                soundFx.playClick();
                openLightbox(0);
              }}
              className="p-2 rounded-full bg-[#F7F3ED] border border-[#E9E1D8] hover:border-slate-400 text-[#080A14] transition-colors"
              title="Previous Photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                openLightbox(1);
              }}
              className="p-2 rounded-full bg-[#F7F3ED] border border-[#E9E1D8] hover:border-slate-400 text-[#080A14] transition-colors"
              title="Next Photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gallery Masonry Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_GALLERY.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              onMouseEnter={() => soundFx.playHover()}
              className="relative h-64 rounded-3xl overflow-hidden cursor-pointer group glass-fest-card hover:border-[#7C3AED]/40 shadow-xl transition-all duration-300 transform hover:-translate-y-1.5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A14] via-[#080A14]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between font-sans">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-md border border-[#E9E1D8] text-[#080A14] text-[10px] font-bold uppercase rounded-full shadow-sm font-mono">
                    {item.category}
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#080A14] text-white font-mono text-[10px] rounded-full font-bold">
                    {item.year}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-[#E9DDFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-1 font-normal">
                    {item.caption}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#E9DDFF] pt-1 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    <Maximize2 className="w-3 h-3" />
                    <span>Click to expand</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {currentItem && (
          <div
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A14]/80 p-4 backdrop-blur-xl animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white backdrop-blur-2xl border border-[#E9E1D8] rounded-3xl overflow-hidden shadow-2xl text-[#080A14]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute top-4 right-4 text-slate-600 hover:text-[#080A14] p-2 rounded-full bg-slate-100 border border-[#E9E1D8] z-20"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev & Next Arrow Buttons */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#080A14]/80 hover:bg-[#080A14] border border-slate-700 text-white hover:scale-110 transition-all z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#080A14]/80 hover:bg-[#080A14] border border-slate-700 text-white hover:scale-110 transition-all z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Viewer */}
              <div className="relative h-[60vh] max-h-[500px]">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Caption */}
              <div className="p-6 bg-[#F7F3ED] space-y-2 border-t border-[#E9E1D8] font-mono">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                    <span className="text-base font-bold text-[#080A14] font-heading">{currentItem.title}</span>
                  </div>
                  <span className="text-xs text-[#7C3AED] font-bold">{currentItem.year} • {currentItem.category}</span>
                </div>
                <p className="text-xs text-[#555765] font-sans leading-relaxed font-normal">
                  {currentItem.caption}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

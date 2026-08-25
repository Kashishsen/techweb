import React, { useState, useEffect } from 'react';
import { FEST_INFO } from '../data/mockData';
import { Clock, Heart, Globe, Share2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#080A14] text-slate-300 font-mono text-xs py-14 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand & Tagline */}
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white font-bold font-mono text-xs shadow-lg shadow-[#7C3AED]/30">
                N26
              </div>
              <span className="font-heading font-extrabold text-2xl text-white tracking-wider">
                NIRVAN <span className="text-[#9B6CFF]">'26</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans font-medium">
              "{FEST_INFO.tagline}" • Graphic Era Hill University (GEHU Campus)
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold">
            {['Home', 'About', 'Events', 'Schedule', 'Speakers', 'Gallery', 'Sponsors', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => soundFx.playHover()}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Live Clock */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex items-center gap-1.5 text-white font-mono text-[11px] bg-slate-900 px-3.5 py-1.5 rounded-full border border-slate-800 font-bold">
              <Clock className="w-3.5 h-3.5 text-[#9B6CFF]" />
              <span>GEHU LOCAL TIME: {timeStr}</span>
            </div>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400 font-semibold">
              <span className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-300">
                <Globe className="w-3.5 h-3.5 text-white" />
                gehu.ac.in
              </span>
              <span className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-[#9B6CFF]">
                <Share2 className="w-3.5 h-3.5" />
                @nirvangehu
              </span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-semibold">
          <div>
            © 2026 NIRVAN Technical Fest • GEHU Campus. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with engineering craft for WEB-A-THON 4.0</span>
            <Heart className="w-3 h-3 text-red-500 fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
};

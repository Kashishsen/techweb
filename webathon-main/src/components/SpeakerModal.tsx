import React from 'react';
import type { Speaker } from '../types';
import { X, ArrowLeft, Clock, MapPin, Globe, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface SpeakerModalProps {
  speaker: Speaker | null;
  onClose: () => void;
}

export const SpeakerModal: React.FC<SpeakerModalProps> = ({ speaker, onClose }) => {
  if (!speaker) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto">
        
        {/* Top Back Link */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="flex items-center gap-2 text-xs font-mono text-slate-950 hover:text-purple-700 font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO SPEAKERS
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="text-slate-400 hover:text-slate-900 p-2 rounded-full bg-slate-100 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start font-sans">
          
          {/* Photograph */}
          <div className="sm:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <img
                src={speaker.image}
                alt={speaker.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            </div>

            <div className="flex items-center justify-center gap-3">
              {speaker.linkedin && (
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 hover:text-purple-700 transition-colors flex items-center gap-1.5 font-mono text-xs font-semibold"
                >
                  <Globe className="w-4 h-4 text-slate-900" />
                  <span>LinkedIn Profile</span>
                </a>
              )}
            </div>
          </div>

          {/* Details & Bio */}
          <div className="sm:col-span-7 space-y-4">
            <div>
              <span className="text-xs font-mono text-purple-700 uppercase tracking-widest font-bold">GUEST SPEAKER</span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-950">{speaker.name}</h2>
              <div className="text-sm font-mono text-purple-700 font-bold mt-1">{speaker.designation}</div>
              <div className="text-xs font-mono text-slate-500 font-semibold">{speaker.organization}</div>
            </div>

            {/* Session Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-950 font-bold font-mono text-xs">
                <Sparkles className="w-4 h-4 text-purple-600" />
                KEYNOTE / SESSION TOPIC
              </div>
              <div className="text-sm font-heading font-bold text-slate-950">{speaker.sessionTopic}</div>
              
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-600 font-semibold pt-2 border-t border-slate-200">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-900" />
                  <span>{speaker.sessionTime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-700" />
                  <span>{speaker.sessionVenue}</span>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold font-mono text-slate-950 uppercase">BIOGRAPHY</h3>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {speaker.fullBio}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

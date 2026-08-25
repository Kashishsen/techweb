import React from 'react';
import type { FestEvent } from '../types';
import { X, Calendar, Clock, MapPin, Users, Award, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface EventDetailModalProps {
  event: FestEvent | null;
  onClose: () => void;
  onRegisterEvent: (eventId: string) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  onClose,
  onRegisterEvent
}) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="absolute top-5 right-5 text-slate-500 hover:text-slate-950 p-2 rounded-full bg-slate-100 border border-slate-200 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner Image */}
        <div className="relative h-56 rounded-2xl overflow-hidden mb-6 border border-slate-200">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex items-end p-6">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-md border border-slate-200 text-slate-950 text-xs font-bold uppercase rounded-full shadow-sm">
                {event.category}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
                {event.title}
              </h2>
              <p className="text-sm font-mono text-purple-300">{event.tagline}</p>
            </div>
          </div>
        </div>

        {/* Key Event Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 text-xs font-mono">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-slate-900 flex-shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">DATE</div>
              <div className="text-slate-950 font-bold">{event.date}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-purple-700 flex-shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">TIME</div>
              <div className="text-slate-950 font-bold">{event.time}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-pink-600 flex-shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">VENUE</div>
              <div className="text-slate-950 font-bold truncate">{event.venue}</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
            <Users className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">TEAM SIZE</div>
              <div className="text-slate-950 font-bold">{event.teamSize}</div>
            </div>
          </div>
        </div>

        {/* Overview Description */}
        <div className="space-y-3 mb-6 font-sans">
          <h3 className="text-xs font-bold font-mono text-purple-700 uppercase tracking-wider">OVERVIEW & OBJECTIVE</h3>
          <p className="text-slate-700 text-sm leading-relaxed font-normal">
            {event.fullDescription}
          </p>
        </div>

        {/* Prize Pool & Fee */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold font-mono text-sm">
              <Award className="w-5 h-5 text-amber-600" />
              PRIZE POOL: {event.prizePool}
            </div>
            {event.prizeBreakdown && (
              <div className="space-y-1 font-mono text-xs pt-2 border-t border-amber-200/80">
                {event.prizeBreakdown.map((pb, idx) => (
                  <div key={idx} className="flex justify-between text-slate-800">
                    <span>{pb.place}</span>
                    <span className="text-amber-900 font-bold">{pb.amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 font-mono text-xs">
            <div className="text-slate-950 font-bold text-sm">FEE & ELIGIBILITY</div>
            <div className="flex justify-between text-slate-700">
              <span>Registration Fee:</span>
              <span className="text-purple-700 font-bold">{event.fee}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 text-slate-600">
              <span className="text-slate-950 font-bold">Eligibility: </span>
              {event.eligibility}
            </div>
          </div>
        </div>

        {/* Rules */}
        <div className="space-y-3 mb-6">
          <h3 className="text-xs font-bold font-mono text-purple-700 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            RULES & REGULATIONS
          </h3>
          <ul className="space-y-2 font-sans text-xs text-slate-700">
            {event.rules.map((rule, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-700 flex-shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Timeline */}
        {event.timeline && (
          <div className="space-y-3 mb-8">
            <h3 className="text-xs font-bold font-mono text-slate-950 uppercase tracking-wider">EVENT TIMELINE</h3>
            <div className="space-y-2 font-mono text-xs">
              {event.timeline.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-purple-700 font-semibold">{item.time}</span>
                  <span className="text-slate-800">{item.activity}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-slate-500">
            Official Contact: <span className="text-purple-700 font-semibold">nirvan@gehu.in</span>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
              onRegisterEvent(event.id);
            }}
            className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold text-sm tracking-wide shadow-xl flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            Register for {event.title}
          </button>
        </div>

      </div>
    </div>
  );
};

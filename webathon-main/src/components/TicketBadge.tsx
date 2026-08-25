import React, { useRef } from 'react';
import type { GeneratedTicket } from '../types';
import { Download, CheckCircle2, ShieldCheck, Sparkles, X, Printer } from 'lucide-react';
import html2canvas from 'html2canvas';
import { soundFx } from '../utils/sound';

interface TicketBadgeProps {
  ticket: GeneratedTicket;
  onClose: () => void;
}

export const TicketBadge: React.FC<TicketBadgeProps> = ({ ticket, onClose }) => {
  const badgeRef = useRef<HTMLDivElement>(null);

  const handleDownloadImage = async () => {
    soundFx.playClick();
    if (!badgeRef.current) return;
    try {
      const canvas = await html2canvas(badgeRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `NIRVAN_26_PASS_${ticket.ticketId}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Badge download failed:', err);
    }
  };

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-md bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-2 rounded-full bg-slate-100 border border-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Notification */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mb-3 border border-emerald-200">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-extrabold font-heading text-slate-950">Registration Confirmed</h3>
          <p className="text-xs text-purple-700 font-mono mt-1 font-semibold">Official Digital Event Pass Issued</p>
        </div>

        {/* Apple White Digital Pass Badge Container */}
        <div 
          ref={badgeRef}
          className="relative bg-gradient-to-br from-white via-slate-50 to-slate-100 border-2 border-slate-950 rounded-3xl p-6 shadow-xl overflow-hidden group"
        >
          {/* Top Brand Bar */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-950 p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center font-bold text-xs text-white font-mono">
                  N26
                </div>
              </div>
              <div>
                <div className="text-xs font-bold font-heading text-slate-950 tracking-wider">NIRVAN '26</div>
                <div className="text-[10px] text-slate-500 font-mono font-semibold">GEHU CAMPUS</div>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-full text-[10px] text-slate-800 font-mono font-bold">
              <ShieldCheck className="w-3 h-3 text-slate-900" />
              {ticket.status}
            </div>
          </div>

          {/* Ticket ID */}
          <div className="mb-4">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-semibold">PASS ID</span>
            <div className="text-lg font-mono font-bold text-slate-950 tracking-wider flex items-center justify-between">
              <span>{ticket.ticketId}</span>
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
            </div>
          </div>

          {/* Attendee Details */}
          <div className="space-y-3 font-mono text-xs mb-5 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">ATTENDEE NAME</div>
              <div className="text-sm font-bold text-slate-950 capitalize">{ticket.fullName}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase font-semibold">COLLEGE / INSTITUTION</div>
              <div className="text-slate-800 font-semibold truncate">{ticket.college}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-semibold">EVENT / TRACK</div>
                <div className="text-purple-700 font-bold truncate">{ticket.eventName}</div>
              </div>
              {ticket.teamName && (
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">TEAM SQUAD</div>
                  <div className="text-slate-950 font-bold truncate">{ticket.teamName}</div>
                </div>
              )}
            </div>
          </div>

          {/* QR Code Section */}
          <div className="flex items-center justify-between bg-slate-900 p-3.5 rounded-2xl text-white">
            <div className="space-y-1">
              <div className="text-[10px] text-slate-300 font-mono">OCTOBER 12 - 13, 2026</div>
              <div className="text-[10px] text-purple-300 font-mono font-bold">GATE SCAN PASS</div>
            </div>
            <div className="w-14 h-14 bg-white p-1 rounded-xl flex items-center justify-center">
              <svg className="w-full h-full text-slate-950" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm9-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm11-2h2v2h-2v-2zm-2 2h2v2h-2v-2zm4 0h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-4 0h2v2h-2v-2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleDownloadImage}
            className="w-full flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-slate-950 hover:bg-slate-800 text-white font-semibold rounded-full text-xs shadow-lg transition-all"
          >
            <Download className="w-4 h-4" />
            Download Pass
          </button>
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 rounded-full text-xs transition-colors font-semibold"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { MOCK_SPONSORS } from '../data/mockData';
import { generateSponsorshipProspectus } from '../utils/pdfGenerator';
import { Download, ShieldCheck, ExternalLink, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Sponsors: React.FC = () => {
  const [sponsorshipInquiryOpen, setSponsorshipInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const titleSponsors = MOCK_SPONSORS.filter(s => s.tier === 'title');
  const goldSponsors = MOCK_SPONSORS.filter(s => s.tier === 'gold');
  const communitySponsors = MOCK_SPONSORS.filter(s => s.tier === 'community');

  const handleDownloadProspectus = () => {
    soundFx.playSuccess();
    generateSponsorshipProspectus();
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSuccess();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setSponsorshipInquiryOpen(false);
    }, 2500);
  };

  return (
    <section id="sponsors" className="py-20 relative bg-[#F7F3ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            PARTNERS & ECOSYSTEM
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
            Our <span className="text-[#7C3AED]">Sponsors & Partners</span>
          </h2>
          <p className="text-[#555765] font-sans text-base font-medium">
            Backed by visionary companies driving engineering excellence, cloud computing, and developer tools.
          </p>
        </div>

        {/* TITLE SPONSORS TIER */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-300 text-amber-900 font-mono text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              TITLE SPONSORS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {titleSponsors.map((sp) => (
              <a
                key={sp.id}
                href={sp.website}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                className="glass-fest-card p-8 rounded-3xl border border-amber-300 hover:border-amber-500 text-center space-y-3 group transition-all transform hover:-translate-y-1.5"
              >
                <div className="text-3xl font-extrabold font-heading text-slate-700 group-hover:text-[#080A14] transition-colors">
                  {sp.logoText}
                </div>
                <div className="text-xs font-mono text-[#555765] font-semibold">{sp.tagline}</div>
                <div className="flex items-center justify-center gap-1 text-[11px] font-mono text-amber-800 pt-2 font-bold">
                  <span>Visit Website</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* GOLD SPONSORS TIER */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] text-[#080A14] font-mono text-xs uppercase tracking-widest font-bold">
              GOLD SPONSORS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {goldSponsors.map((sp) => (
              <a
                key={sp.id}
                href={sp.website}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                className="glass-fest-card p-6 rounded-2xl border border-[#E9E1D8] hover:border-[#7C3AED]/40 text-center space-y-2 group transition-all"
              >
                <div className="text-xl font-bold font-heading text-slate-700 group-hover:text-[#7C3AED] transition-colors">
                  {sp.logoText}
                </div>
                <div className="text-[10px] font-mono text-[#555765] truncate font-semibold">{sp.tagline}</div>
              </a>
            ))}
          </div>
        </div>

        {/* COMMUNITY PARTNERS TIER */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="px-3.5 py-1.5 rounded-full bg-[#E9DDFF]/60 border border-[#7C3AED]/20 text-[#7C3AED] font-mono text-xs uppercase tracking-widest font-bold">
              COMMUNITY PARTNERS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {communitySponsors.map((sp) => (
              <a
                key={sp.id}
                href={sp.website}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => soundFx.playHover()}
                className="glass-fest-card p-5 rounded-2xl border border-[#E9E1D8] hover:border-[#7C3AED]/40 text-center space-y-1 group transition-all"
              >
                <div className="text-lg font-bold font-heading text-slate-700 group-hover:text-[#7C3AED] transition-colors">
                  {sp.logoText}
                </div>
                <div className="text-[10px] font-mono text-[#555765] font-semibold">{sp.tagline}</div>
              </a>
            ))}
          </div>
        </div>

        {/* Prospectus & Sponsor CTA Bar */}
        <div className="glass-fest-card p-8 rounded-3xl text-center space-y-6 max-w-4xl mx-auto shadow-xl border-[#E9E1D8]">
          <div className="space-y-2 font-sans">
            <h3 className="text-2xl font-bold font-heading text-[#080A14]">
              Want to Sponsor NIRVAN '26?
            </h3>
            <p className="text-sm text-[#555765] max-w-xl mx-auto font-medium">
              Download our official sponsorship prospectus detailing partner tier pricing, keynote slots, 
              booth placements, and recruitment drive opportunities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleDownloadProspectus}
              className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-[#080A14] hover:bg-[#7C3AED] text-white font-semibold text-xs tracking-wide shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download Prospectus (PDF)
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setSponsorshipInquiryOpen(true);
              }}
              className="w-full sm:w-auto py-3.5 px-8 rounded-full bg-white hover:bg-slate-50 border border-[#E9E1D8] text-[#080A14] font-semibold text-xs tracking-wide shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Become a Sponsor
            </button>
          </div>
        </div>

        {/* Sponsorship Inquiry Modal */}
        {sponsorshipInquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A14]/60 p-4 backdrop-blur-xl">
            <div className="relative w-full max-w-md bg-white/95 backdrop-blur-2xl border border-[#E9E1D8] rounded-3xl p-6 shadow-2xl text-[#080A14] font-sans">
              <h3 className="text-xl font-bold font-heading text-[#080A14] mb-2">Sponsorship Inquiry</h3>
              <p className="text-xs text-[#555765] font-mono mb-4 font-semibold">Partner with NIRVAN '26 at GEHU Campus.</p>

              {inquirySent ? (
                <div className="py-8 text-center space-y-3 font-mono">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <div className="text-[#080A14] font-bold">Inquiry Transmitted!</div>
                  <div className="text-xs text-[#555765]">Our organizing committee will contact you within 24 hours.</div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs font-sans">
                  <div>
                    <label className="block text-[#080A14] mb-1 font-mono font-semibold">COMPANY / ORGANIZATION NAME</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[#080A14] mb-1 font-mono font-semibold">WORK EMAIL</label>
                    <input
                      type="email"
                      required
                      placeholder="sponsor@acme.com"
                      className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[#080A14] mb-1 font-mono font-semibold">PREFERRED TIER</label>
                    <select className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium">
                      <option>Title Sponsor (₹ 1.5L)</option>
                      <option>Gold Sponsor (₹ 75K)</option>
                      <option>Community Partner (₹ 25K / In-Kind)</option>
                    </select>
                  </div>
                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSponsorshipInquiryOpen(false)}
                      className="px-4 py-2 bg-slate-100 rounded-full text-slate-700 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#080A14] hover:bg-[#7C3AED] rounded-full text-white font-semibold"
                    >
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { MOCK_FAQS, FEST_INFO } from '../data/mockData';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp, Send, CheckCircle2, MessageSquare, Compass } from 'lucide-react';
import { soundFx } from '../utils/sound';

export const Contact: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const toggleFaq = (idx: number) => {
    soundFx.playClick();
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSuccess();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 relative bg-[#FCFAF7] border-t border-[#E9E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E1D8] shadow-sm text-[#7C3AED] text-xs font-semibold uppercase tracking-wider font-mono">
            <Compass className="w-3.5 h-3.5 text-[#7C3AED]" />
            CONNECT & REACH OUT
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-[#080A14] tracking-tight">
            Venue & <span className="text-[#7C3AED]">Organizing Team</span>
          </h2>
          <p className="text-[#555765] font-sans text-base font-medium">
            Have questions about registrations, travel accommodation, or team rules? We're here to assist.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs">
          <div className="glass-fest-card p-6 rounded-3xl flex items-center gap-4 border-[#E9E1D8]">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F3ED] border border-[#E9E1D8] flex items-center justify-center text-[#080A14] flex-shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[#555765] uppercase font-mono text-[10px] font-semibold">OFFICIAL EMAIL</div>
              <a href={`mailto:${FEST_INFO.email}`} className="text-base font-bold text-[#080A14] hover:text-[#7C3AED] transition-colors">
                {FEST_INFO.email}
              </a>
              <div className="text-[10px] text-[#555765] font-mono">Response within 24h</div>
            </div>
          </div>

          <div className="glass-fest-card p-6 rounded-3xl flex items-center gap-4 border-[#E9E1D8]">
            <div className="w-12 h-12 rounded-2xl bg-[#E9DDFF]/60 border border-purple-200 flex items-center justify-center text-[#7C3AED] flex-shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[#555765] uppercase font-mono text-[10px] font-semibold">HELPLINE PHONE</div>
              <a href={`tel:${FEST_INFO.phone}`} className="text-base font-bold text-[#080A14] hover:text-[#7C3AED] transition-colors">
                {FEST_INFO.phone}
              </a>
              <div className="text-[10px] text-[#555765] font-mono">Mon - Sat (9 AM - 6 PM)</div>
            </div>
          </div>

          <div className="glass-fest-card p-6 rounded-3xl flex items-center gap-4 border-[#E9E1D8]">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 flex-shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[#555765] uppercase font-mono text-[10px] font-semibold">FESTIVAL VENUE</div>
              <div className="text-base font-bold text-[#080A14]">{FEST_INFO.college}</div>
              <div className="text-[10px] text-[#555765] font-mono">Clement Town, Dehradun, UK</div>
            </div>
          </div>
        </div>

        {/* Contact Form & FAQ Dual Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Inquiry Form */}
          <div className="lg:col-span-6 glass-fest-card p-6 sm:p-8 rounded-3xl space-y-6 border-[#E9E1D8]">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#080A14] font-mono text-xs uppercase font-bold">
                <MessageSquare className="w-4 h-4 text-[#7C3AED]" />
                DIRECT INQUIRY FORM
              </div>
              <h3 className="text-2xl font-bold font-heading text-[#080A14]">Send Us a Message</h3>
            </div>

            {formSent ? (
              <div className="py-12 text-center space-y-3 font-mono">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <div className="text-lg font-bold text-[#080A14]">Message Transmitted</div>
                <p className="text-xs text-[#555765] max-w-xs mx-auto">
                  Thank you! Our NIRVAN organizing team will get back to your email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-[#080A14] mb-1 font-mono font-semibold">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-2xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[#080A14] mb-1 font-mono font-semibold">YOUR EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-2xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[#080A14] mb-1 font-mono font-semibold">MESSAGE / QUESTION</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can the NIRVAN organizing committee help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F7F3ED] border border-[#E9E1D8] rounded-2xl p-3 text-[#080A14] focus:border-[#7C3AED] focus:outline-none font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#080A14] hover:bg-[#7C3AED] text-white font-bold font-heading text-xs tracking-wide rounded-full shadow-xl flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-bold font-heading text-[#080A14] uppercase tracking-wide">
              Frequently Asked <span className="text-[#7C3AED]">Questions</span>
            </h3>

            <div className="space-y-3 font-sans">
              {MOCK_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="glass-fest-card rounded-2xl overflow-hidden transition-colors border-[#E9E1D8]"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left font-semibold text-sm text-[#080A14] hover:text-[#7C3AED] flex items-center justify-between gap-3 font-heading"
                  >
                    <span>{faq.question}</span>
                    {openFaqIdx === idx ? (
                      <ChevronUp className="w-4 h-4 text-[#7C3AED] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFaqIdx === idx && (
                    <div className="px-4 pb-4 text-xs text-[#555765] leading-relaxed border-t border-[#E9E1D8] pt-3 font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import type { RegistrationFormData, GeneratedTicket } from '../types';
import { MOCK_EVENTS } from '../data/mockData';
import { X, User, Mail, Phone, Building, Layers, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundFx } from '../utils/sound';
import { TicketBadge } from './TicketBadge';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedEventId?: string;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  onClose,
  preselectedEventId
}) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: '',
    email: '',
    phone: '',
    college: 'Graphic Era Hill University',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    selectedEventId: preselectedEventId || 'general',
    teamName: '',
    teamMembers: [''],
    agreeTerms: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generatedTicket, setGeneratedTicket] = useState<GeneratedTicket | null>(null);

  useEffect(() => {
    if (preselectedEventId) {
      setFormData(prev => ({ ...prev, selectedEventId: preselectedEventId }));
    }
  }, [preselectedEventId]);

  if (!isOpen) return null;

  const selectedEvent = MOCK_EVENTS.find(e => e.id === formData.selectedEventId);
  const isTeamEvent = selectedEvent && selectedEvent.teamSize !== 'Individual Registration' && formData.selectedEventId !== 'general';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleTeamMemberChange = (index: number, val: string) => {
    const updated = [...(formData.teamMembers || [])];
    updated[index] = val;
    setFormData(prev => ({ ...prev, teamMembers: updated }));
  };

  const addTeamMember = () => {
    soundFx.playClick();
    if ((formData.teamMembers?.length || 0) < 3) {
      setFormData(prev => ({
        ...prev,
        teamMembers: [...(prev.teamMembers || []), '']
      }));
    }
  };

  const removeTeamMember = (index: number) => {
    soundFx.playClick();
    const updated = [...(formData.teamMembers || [])];
    updated.splice(index, 1);
    setFormData(prev => ({ ...prev, teamMembers: updated }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Valid phone number is required';
    if (!formData.college.trim()) errs.college = 'College name is required';
    if (isTeamEvent && !formData.teamName?.trim()) errs.teamName = 'Team name is required for this event';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    soundFx.playSuccess();

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const eventTitle = formData.selectedEventId === 'general' 
      ? 'General Fest Admission' 
      : selectedEvent?.title || 'NIRVAN Competition';

    const ticket: GeneratedTicket = {
      ticketId: `NIRVAN-2026-${randomNum}`,
      fullName: formData.fullName,
      email: formData.email,
      college: formData.college,
      eventName: eventTitle,
      teamName: isTeamEvent ? formData.teamName : undefined,
      qrData: `NIRVAN26|${formData.fullName}|${eventTitle}|${randomNum}`,
      issueDate: new Date().toLocaleDateString(),
      status: 'VERIFIED'
    };

    setGeneratedTicket(ticket);
  };

  if (generatedTicket) {
    return (
      <TicketBadge
        ticket={generatedTicket}
        onClose={() => {
          setGeneratedTicket(null);
          onClose();
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-900 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h2 className="text-2xl font-extrabold font-heading text-slate-950">
                {formData.selectedEventId === 'general' 
                  ? 'Fest Registration' 
                  : `Register for ${selectedEvent?.title}`}
              </h2>
            </div>
            <p className="text-xs text-slate-500 font-mono mt-1 font-semibold">
              GEHU Campus • October 12 - 13, 2026
            </p>
          </div>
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          {/* Select Track */}
          <div>
            <label className="block text-xs font-semibold text-slate-950 mb-1.5 font-mono">SELECT PARTICIPATION TRACK</label>
            <div className="relative">
              <Layers className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <select
                name="selectedEventId"
                value={formData.selectedEventId}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-slate-950 focus:border-slate-400 focus:outline-none transition-colors font-medium"
              >
                <option value="general">✨ General Admission Pass (All Keynotes & Exhibitions)</option>
                {MOCK_EVENTS.map(evt => (
                  <option key={evt.id} value={evt.id}>
                    🏆 {evt.title} ({evt.fee})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">FULL NAME *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="fullName"
                  placeholder="e.g. Alex Morgan"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full bg-slate-50 border ${
                    errors.fullName ? 'border-red-500' : 'border-slate-200'
                  } rounded-2xl py-3 pl-10 pr-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium`}
                />
              </div>
              {errors.fullName && <span className="text-[10px] text-red-500">{errors.fullName}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">EMAIL ADDRESS *</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="alex@gehu.ac.in"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full bg-slate-50 border ${
                    errors.email ? 'border-red-500' : 'border-slate-200'
                  } rounded-2xl py-3 pl-10 pr-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium`}
                />
              </div>
              {errors.email && <span className="text-[10px] text-red-500">{errors.email}</span>}
            </div>
          </div>

          {/* Phone & College */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">PHONE NUMBER *</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full bg-slate-50 border ${
                    errors.phone ? 'border-red-500' : 'border-slate-200'
                  } rounded-2xl py-3 pl-10 pr-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium`}
                />
              </div>
              {errors.phone && <span className="text-[10px] text-red-500">{errors.phone}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">COLLEGE / INSTITUTION *</label>
              <div className="relative">
                <Building className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="college"
                  placeholder="e.g. GEHU Campus"
                  value={formData.college}
                  onChange={handleInputChange}
                  className={`w-full bg-slate-50 border ${
                    errors.college ? 'border-red-500' : 'border-slate-200'
                  } rounded-2xl py-3 pl-10 pr-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium`}
                />
              </div>
              {errors.college && <span className="text-[10px] text-red-500">{errors.college}</span>}
            </div>
          </div>

          {/* Branch & Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">BRANCH / STREAM</label>
              <input
                type="text"
                name="branch"
                placeholder="e.g. CSE / IT / ECE"
                value={formData.branch}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ACADEMIC YEAR</label>
              <select
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-slate-950 focus:border-slate-400 focus:outline-none font-medium"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>
          </div>

          {/* Team Details */}
          {isTeamEvent && (
            <div className="p-4 bg-purple-50/60 border border-purple-200 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-purple-900 font-bold font-mono">
                <Users className="w-4 h-4 text-purple-700" />
                TEAM DELEGATION ({selectedEvent.teamSize})
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">TEAM / SQUAD NAME *</label>
                <input
                  type="text"
                  name="teamName"
                  placeholder="e.g. CyberKnights"
                  value={formData.teamName}
                  onChange={handleInputChange}
                  className={`w-full bg-white border ${
                    errors.teamName ? 'border-red-500' : 'border-slate-200'
                  } rounded-xl py-2 px-3 text-slate-950 focus:border-purple-600 focus:outline-none font-medium`}
                />
                {errors.teamName && <span className="text-[10px] text-red-500">{errors.teamName}</span>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">TEAMMATE NAMES (OPTIONAL)</label>
                {formData.teamMembers?.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-2 mb-2">
                    <input
                      type="text"
                      placeholder={`Teammate #${idx + 1} Name`}
                      value={member}
                      onChange={(e) => handleTeamMemberChange(idx, e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs text-slate-950 font-medium"
                    />
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => removeTeamMember(idx)}
                        className="text-red-500 hover:text-red-700 text-xs px-2"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                {(formData.teamMembers?.length || 0) < 3 && (
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="text-xs text-purple-700 hover:text-purple-900 underline font-mono font-semibold"
                  >
                    + Add Teammate
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-slate-950 hover:bg-slate-800 text-white font-bold font-heading text-sm tracking-wide rounded-full shadow-xl flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Issue Digital Pass
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

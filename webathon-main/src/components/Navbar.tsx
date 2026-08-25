import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, MousePointer, Menu, X, Sparkles } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface NavbarProps {
  onOpenRegister: (eventId?: string) => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRegister,
  cursorEnabled,
  onToggleCursor
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [soundActive, setSoundActive] = useState(soundFx.isEnabled());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section scroll spy
      const sections = ['home', 'about', 'events', 'schedule', 'speakers', 'gallery', 'sponsors', 'contact'];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const state = soundFx.toggleSound();
    setSoundActive(state);
  };

  const navLinks = [
    { label: 'Home', id: 'home', href: '#home' },
    { label: 'About', id: 'about', href: '#about' },
    { label: 'Events', id: 'events', href: '#events' },
    { label: 'Schedule', id: 'schedule', href: '#schedule' },
    { label: 'Speakers', id: 'speakers', href: '#speakers' },
    { label: 'Gallery', id: 'gallery', href: '#gallery' },
    { label: 'Sponsors', id: 'sponsors', href: '#sponsors' },
    { label: 'Contact', id: 'contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 p-4 sm:p-5 transition-all duration-300 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        {/* Floating Warm Cream Pill Container */}
        <div
          className={`px-6 py-2.5 rounded-full transition-all duration-500 flex items-center justify-between ${
            scrolled
              ? 'bg-[#F7F3ED]/95 backdrop-blur-2xl border border-[#E9E1D8] shadow-xl shadow-[#080A14]/10'
              : 'bg-[#F7F3ED]/85 backdrop-blur-xl border border-[#E9E1D8] shadow-lg shadow-[#080A14]/5'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => soundFx.playClick()}
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 rounded-full bg-[#080A14] p-[1px] shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#080A14] rounded-full flex items-center justify-center font-bold text-xs text-white font-mono">
                N26
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-sm tracking-tight text-[#080A14] group-hover:text-[#7C3AED] transition-colors">
                NIRVAN
              </span>
              <span className="text-[10px] font-mono font-bold bg-[#E9DDFF] text-[#7C3AED] border border-[#7C3AED]/20 px-2 py-0.5 rounded-full">
                '26
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with Active Dot Indicator */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold tracking-wide">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => soundFx.playHover()}
                  className={`relative py-1.5 transition-colors ${
                    isActive ? 'text-[#7C3AED] font-bold' : 'text-[#080A14]/75 hover:text-[#7C3AED]'
                  }`}
                >
                  {link.label}
                  {/* Active Indicator Line/Dot */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Controls & CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              title={soundActive ? "Mute Audio" : "Enable Audio"}
              className={`p-2 rounded-full border transition-all ${
                soundActive
                  ? 'bg-white border-[#E9E1D8] text-[#7C3AED]'
                  : 'bg-white/60 border-[#E9E1D8] text-slate-400 hover:text-slate-700'
              }`}
            >
              {soundActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* Reticle Cursor Toggle */}
            <button
              onClick={() => {
                soundFx.playClick();
                onToggleCursor();
              }}
              title={cursorEnabled ? "Disable Reticle Cursor" : "Enable Reticle Cursor"}
              className={`p-2 rounded-full border transition-all ${
                cursorEnabled
                  ? 'bg-white border-[#E9E1D8] text-[#7C3AED]'
                  : 'bg-white/60 border-[#E9E1D8] text-slate-400 hover:text-slate-700'
              }`}
            >
              <MousePointer className="w-3.5 h-3.5" />
            </button>

            {/* Apple Dark Pill Register Button */}
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenRegister();
              }}
              className="py-2 px-5 bg-[#080A14] hover:bg-[#7C3AED] text-white font-semibold text-xs rounded-full shadow-md hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9B6CFF]" />
              Register Now
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => {
                soundFx.playClick();
                onOpenRegister();
              }}
              className="py-1.5 px-3 bg-[#080A14] text-white font-medium text-xs rounded-full"
            >
              Register
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 text-[#080A14] hover:text-[#7C3AED]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-3 bg-[#F7F3ED]/95 backdrop-blur-2xl border border-[#E9E1D8] rounded-3xl p-6 space-y-4 shadow-2xl animate-fadeIn">
            <nav className="flex flex-col space-y-3 text-sm font-semibold">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    soundFx.playClick();
                    setMobileMenuOpen(false);
                  }}
                  className="text-[#080A14] hover:text-[#7C3AED] py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-4 border-t border-[#E9E1D8] flex items-center justify-between">
              <span className="text-xs text-slate-500">Audio & Cursor</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSoundToggle}
                  className="p-2 rounded-full bg-white border border-[#E9E1D8] text-[#7C3AED]"
                >
                  {soundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    onToggleCursor();
                  }}
                  className="p-2 rounded-full bg-white border border-[#E9E1D8] text-[#7C3AED]"
                >
                  <MousePointer className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { FEST_INFO } from '../data/mockData';
import { Sparkles, Calendar, MapPin, ArrowRight, Zap, Trophy, Users, ShieldCheck, ChevronDown } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface HeroProps {
  onExploreEvents: () => void;
  onOpenRegister: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreEvents, onOpenRegister }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-10-12T09:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  // HTML5 Atmospheric Canvas Engine (Blobs, Orbital Vectors, Connected Particles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Layer 3: Soft Purple & Lavender Ambient Gradient Globs
    const blobs = [
      { x: width * 0.2, y: height * 0.35, vx: 0.2, vy: 0.15, r: 300, color: 'rgba(124, 58, 237, 0.08)' },
      { x: width * 0.8, y: height * 0.4, vx: -0.15, vy: 0.2, r: 320, color: 'rgba(155, 108, 255, 0.06)' },
      // Warm Pink Highlight Behind Heading
      { x: width * 0.5, y: height * 0.28, vx: 0.1, vy: -0.1, r: 250, color: 'rgba(244, 114, 182, 0.07)' },
      { x: width * 0.5, y: height * 0.65, vx: 0.15, vy: -0.15, r: 280, color: 'rgba(233, 221, 255, 0.22)' },
    ];

    // Layer 5: Connected Floating Particles
    const numParticles = 28;
    const particles: { x: number; y: number; vx: number; vy: number; radius: number; opacity: number }[] = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.4 + 0.15
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render soft fluid gradient blobs
      for (const b of blobs) {
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < 100 || b.x > width - 100) b.vx *= -1;
        if (b.y < 100 || b.y > height - 100) b.vy *= -1;

        const dx = mouseX - b.x;
        const dy = mouseY - b.y;
        b.x += dx * 0.002;
        b.y += dy * 0.002;

        const grad = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 4: Orbital Vector Path Ellipse
      angle += 0.0008;
      const centerX = width / 2;
      const centerY = height * 0.42;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, 480, 200, Math.PI / 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.05)';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 14]);
      ctx.stroke();
      ctx.restore();

      // Render floating particles & faint node connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${p.opacity})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.08 * (1 - pdist / 100)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-36 pb-24 flex flex-col items-center justify-between overflow-hidden bg-[#F7F3ED] subtle-dotted-grid">
      {/* HTML5 Atmospheric Canvas Engine */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none filter blur-md" />

      {/* LEFT-SIDE VISUAL SYSTEM (INNOVATE // 01) */}
      <div className="hidden xl:flex absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 z-10 flex-col items-center space-y-6 pointer-events-none">
        <div className="relative group pointer-events-auto">
          {/* Outer Orbit Ring */}
          <div className="absolute -inset-4 rounded-full border border-dashed border-[#9B6CFF]/30 animate-orbit-rotate pointer-events-none" />
          {/* Glass Orb */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/95 via-[#E9DDFF]/60 to-[#9B6CFF]/30 backdrop-blur-xl border border-white/90 shadow-lg shadow-[#7C3AED]/10 flex items-center justify-center animate-float-slow">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#9B6CFF] shadow-inner" />
          </div>
        </div>

        {/* Vertical Node Line */}
        <div className="w-px h-16 bg-gradient-to-b from-[#7C3AED]/30 via-[#7C3AED]/15 to-transparent" />

        {/* Technical Label */}
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#080A14]/60 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#E9E1D8] shadow-sm select-none">
          INNOVATE // 01
        </div>
      </div>

      {/* RIGHT-SIDE VISUAL SYSTEM (CREATE // 02) */}
      <div className="hidden xl:flex absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 z-10 flex-col items-center space-y-6 pointer-events-none">
        <div className="relative group pointer-events-auto">
          {/* Layered Translucent 3D Glass Abstract Card */}
          <div className="w-20 h-24 rounded-2xl bg-gradient-to-br from-white/90 via-white/40 to-[#E9DDFF]/30 backdrop-blur-xl border border-white/90 shadow-xl shadow-[#7C3AED]/10 p-3 transform rotate-6 animate-float-slow flex flex-col justify-between">
            <div className="w-full h-1 bg-gradient-to-r from-[#7C3AED] to-[#9B6CFF] rounded-full" />
            <div className="space-y-1">
              <div className="w-3/4 h-1.5 bg-[#7C3AED]/30 rounded-full" />
              <div className="w-1/2 h-1.5 bg-[#9B6CFF]/20 rounded-full" />
            </div>
            <div className="self-end w-3 h-3 rounded-full bg-[#9B6CFF]/40" />
          </div>
        </div>

        {/* Vertical Node Line */}
        <div className="w-px h-16 bg-gradient-to-b from-[#7C3AED]/30 via-[#7C3AED]/15 to-transparent" />

        {/* Technical Label */}
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#080A14]/60 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#E9E1D8] shadow-sm select-none">
          CREATE // 02
        </div>
      </div>

      {/* CENTER HERO CONTENT (70% CLEAN WHITESPACE) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-9 my-auto">
        
        {/* Tag / Event Label Pill */}
        <div className="inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E9E1D8] shadow-sm text-[#080A14] text-xs font-semibold tracking-wide hover:border-[#9B6CFF]/40 transition-colors">
          <span className="w-2 h-2 rounded-full bg-[#9B6CFF] animate-pulse" />
          <span>Graphic Era Hill University • GEHU Campus Fest</span>
        </div>

        {/* NIRVAN '26 Heading */}
        <div className="space-y-4">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black font-heading tracking-tight text-[#080A14]">
            NIRVAN <span className="bg-gradient-to-r from-[#7C3AED] via-[#9B6CFF] to-[#a855f7] bg-clip-text text-transparent text-purple-glow">'26</span>
          </h1>

          <p className="text-2xl sm:text-4xl font-heading font-bold text-[#7C3AED] tracking-tight max-w-3xl mx-auto">
            "{FEST_INFO.tagline}"
          </p>

          <p className="text-base sm:text-lg text-[#555765] font-sans max-w-2xl mx-auto leading-relaxed font-medium">
            Bringing together developers, innovators, designers, and technology enthusiasts for 
            two days of high-stakes hackathons, CTF battles, gaming arenas, and expert keynotes.
          </p>
        </div>

        {/* Date & Location Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#080A14]">
          <div className="flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E9E1D8] shadow-sm font-semibold hover:border-[#9B6CFF]/50 hover:-translate-y-0.5 transition-all">
            <Calendar className="w-4 h-4 text-[#7C3AED]" />
            <span>{FEST_INFO.dates}</span>
          </div>
          <div className="flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E9E1D8] shadow-sm font-semibold hover:border-[#9B6CFF]/50 hover:-translate-y-0.5 transition-all">
            <MapPin className="w-4 h-4 text-[#7C3AED]" />
            <span>{FEST_INFO.venue}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => {
              soundFx.playClick();
              onExploreEvents();
            }}
            className="group w-full sm:w-auto py-4 px-8 rounded-full bg-[#080A14] hover:bg-[#7C3AED] text-white font-semibold text-sm tracking-wide shadow-xl shadow-[#080A14]/10 hover:shadow-[#7C3AED]/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 fill-current text-white" />
            Explore Events
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              onOpenRegister();
            }}
            className="w-full sm:w-auto py-4 px-8 rounded-full bg-white hover:bg-slate-50 border border-[#E9E1D8] hover:border-[#7C3AED]/40 text-[#080A14] font-semibold text-sm tracking-wide shadow-sm hover:shadow-[#7C3AED]/10 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            Register Now
          </button>
        </div>

        {/* Vertical Connecting Accent to Countdown */}
        <div className="flex items-center justify-center gap-3 py-1">
          <div className="w-10 h-px bg-gradient-to-r from-transparent to-[#7C3AED]/30" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#9B6CFF]" />
          <div className="w-10 h-px bg-gradient-to-l from-transparent to-[#7C3AED]/30" />
        </div>

        {/* Integrated Countdown Section */}
        <div className="max-w-2xl mx-auto">
          <div className="text-xs font-mono text-[#7C3AED] uppercase tracking-widest mb-4 flex items-center justify-center gap-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#9B6CFF] animate-pulse" />
            EVENT STARTS IN
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 font-mono">
            {[
              { label: 'DAYS', val: timeLeft.days },
              { label: 'HOURS', val: timeLeft.hours },
              { label: 'MINUTES', val: timeLeft.minutes },
              { label: 'SECONDS', val: timeLeft.seconds }
            ].map((unit) => (
              <div
                key={unit.label}
                className="bg-white/90 backdrop-blur-md rounded-3xl p-4 text-center border border-[#E9E1D8] shadow-md hover:border-[#9B6CFF]/50 transition-all group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[#080A14]">
                  {String(unit.val).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[#7C3AED] mt-1 tracking-wider font-bold">{unit.label}</div>
                {/* Tiny Purple Accent Bar */}
                <div className="w-5 h-0.5 bg-[#9B6CFF]/40 group-hover:bg-[#7C3AED] mx-auto mt-2 rounded-full transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* White Stats Ticker */}
        <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-xs font-mono">
          <div className="flex items-center justify-center gap-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#E9E1D8] shadow-sm">
            <Trophy className="w-5 h-5 text-amber-500" />
            <div className="text-left">
              <div className="text-sm font-bold text-[#080A14]">{FEST_INFO.totalPrizePool}</div>
              <div className="text-[10px] text-[#555765] font-bold">TOTAL PRIZE POOL</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#E9E1D8] shadow-sm">
            <Zap className="w-5 h-5 text-[#7C3AED]" />
            <div className="text-left">
              <div className="text-sm font-bold text-[#080A14]">{FEST_INFO.totalEvents}</div>
              <div className="text-[10px] text-[#555765] font-bold">ARENA COMPETITIONS</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#E9E1D8] shadow-sm">
            <Users className="w-5 h-5 text-[#9B6CFF]" />
            <div className="text-left">
              <div className="text-sm font-bold text-[#080A14]">{FEST_INFO.expectedFootfall}</div>
              <div className="text-[10px] text-[#555765] font-bold">EXPECTED FOOTFALL</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-[#E9E1D8] shadow-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <div className="text-left">
              <div className="text-sm font-bold text-[#080A14]">2 DAYS</div>
              <div className="text-[10px] text-[#555765] font-bold">NON-STOP FESTIVAL</div>
            </div>
          </div>
        </div>

      </div>

      {/* Curved Soft Transition to Below the Fold */}
      <div className="pt-10 relative z-10 text-center">
        <a
          href="#about"
          onClick={() => soundFx.playClick()}
          className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E9E1D8] shadow-sm text-xs font-mono text-[#7C3AED] font-bold hover:border-[#9B6CFF] transition-all hover:scale-105"
        >
          <span>Explore the Experience</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

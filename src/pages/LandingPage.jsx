import { useNavigate } from 'react-router-dom';
import { HiAcademicCap, HiUserGroup, HiShieldCheck, HiArrowRight } from 'react-icons/hi';
import { useState } from 'react';
import sentinelBg from '../assets/sentinel_bg.png';

export default function LandingPage() {
  const navigate = useNavigate();
  const [hoveredZone, setHoveredZone] = useState(null);

  return (
    /* THE GRAND CINEMATIC BASE: Proportional Scale & Elevated Portals */
    <div 
      className="min-h-screen flex flex-col noise-overlay bg-cover bg-center bg-fixed relative overflow-hidden"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.8), transparent, rgba(0,0,0,0.8)), url(${sentinelBg})` 
      }}
    >
      {/* BACKGROUND INTEGRITY: Radial Contrast Overlay */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      
      {/* Nav: Horizontal Axis Header (SaaS-Style) */}
      <nav className="flex justify-between items-center fixed top-8 left-12 right-12 z-50">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-500/40 group-hover:scale-110 transition-transform duration-300">
            <HiShieldCheck className="h-7 w-7 text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-widest uppercase">
            PLAGI<span className="text-blue-500">GUARD</span>
          </span>
        </div>

        <div className="flex items-center gap-12">
          <div className="hidden lg:flex items-center gap-12 text-white text-base font-bold tracking-wide">
            <span className="hover:text-blue-400 cursor-pointer transition-all duration-300 relative group/link">
              Platform
              <span className="absolute -bottom-2 translate-y-2 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover/link:w-full" />
            </span>
            <span className="hover:text-blue-400 cursor-pointer transition-all duration-300 relative group/link">
              Security
              <span className="absolute -bottom-2 translate-y-2 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover/link:w-full" />
            </span>
          </div>
          <button 
            className="bg-white text-black px-14 py-5 rounded-full font-bold text-base transition-all duration-300 ease-out hover:scale-125 hover:shadow-[0_0_35px_rgba(255,255,255,0.5)]"
            onClick={() => navigate('/login/student')}
          >
            Sign In
          </button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-10 pt-32">
        
        {/* FLOATING HERO: Netflix-Style Vert/Horz Centering */}
        <div 
          className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in w-full max-w-6xl mb-40 rounded-[120px]"
          style={{ 
            background: 'radial-gradient(circle, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 75%)',
            padding: '6rem 3rem'
          }}
        >
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[1.1] mb-10 w-full whitespace-nowrap">
            Integrity, analyzed <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-cyan-400 animate-gradient-x">in real-time.</span>
          </h1>
          <p className="text-sm text-white/60 font-black tracking-[0.4em] uppercase">
            The gold standard for academic verification
          </p>
        </div>

        {/* REFINED ACTION ZONE: Maximum Portal Pop */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-7xl mb-64">
          
          {/* Student Entry Console */}
          <div 
            onClick={() => navigate('/login/student')}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
              e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
            }}
            className="group relative w-full max-w-[440px] rounded-[40px] bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-16 flex flex-col items-center text-center space-y-10 cursor-pointer transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) hover:-translate-y-8 hover:scale-[1.12] hover:border-blue-500/50 hover:shadow-[0_45px_100px_-20px_rgba(0,0,0,0.6),0_0_40px_rgba(59,130,246,0.2)]"
          >
            <div 
              className="absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.15), transparent 70%)`
              }}
            />

            <div className="w-20 h-20 rounded-3xl bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all duration-500 shadow-2xl">
              <HiAcademicCap className="h-10 w-10 text-blue-400 group-hover:scale-125 transition-transform duration-500 ease-out" />
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">Student Console</h2>
              <p className="text-[13px] text-gray-400 leading-relaxed font-medium group-hover:text-blue-100/80 transition-colors">
                Verify research integrity against the planet's most comprehensive academic dataset.
              </p>
            </div>
          </div>

          {/* Teacher Console Entry */}
          <div 
            onClick={() => navigate('/login/teacher')}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
              e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
            }}
            className="group relative w-full max-w-[440px] rounded-[40px] bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-16 flex flex-col items-center text-center space-y-10 cursor-pointer transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) hover:-translate-y-8 hover:scale-[1.12] hover:border-indigo-500/50 hover:shadow-[0_45px_100px_-20px_rgba(0,0,0,0.6),0_0_40px_rgba(99,102,241,0.2)]"
          >
            <div 
              className="absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(99, 102, 241, 0.15), transparent 70%)`
              }}
            />

            <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-all duration-500 shadow-2xl">
              <HiUserGroup className="h-10 w-10 text-indigo-400 group-hover:scale-125 transition-transform duration-500 ease-out" />
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">Teacher Console</h2>
              <p className="text-[13px] text-gray-400 leading-relaxed font-medium group-hover:text-indigo-100/80 transition-colors">
                Manage directive heuristics and monitor live transmission integrity across all sectors.
              </p>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-30 px-10 py-10 flex justify-between items-center text-[9px] tracking-[0.4em] text-gray-600 uppercase font-black">
        <div className="flex gap-12">
          <span className="hover:text-gray-400 cursor-help transition-colors">Encrypted Session</span>
          <span className="hover:text-gray-400 cursor-help transition-colors">Kernel V1.0.4-Elite</span>
        </div>
        <div className="opacity-40">
          © 2026 PLAGIGUARD SENTINEL
        </div>
      </footer>
    </div>
  );
}

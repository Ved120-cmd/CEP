import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';
import { HiShieldCheck, HiMail, HiLockClosed, HiArrowLeft, HiFingerPrint, HiLightningBolt } from 'react-icons/hi';
import sentinelBg from '../assets/sentinel_bg.png';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.pathname.includes('teacher') ? 'teacher' : 'student';
  const { login, isLoading } = useAuthStore();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [email, setEmail] = useState(role === 'teacher' ? 'teacher@test.com' : 'student@test.com');
  const [password, setPassword] = useState('password');

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    setMousePos({ x: clientX - left, y: clientY - top });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Security Protocol: All fields required'); return; }
    try {
      await login(email, password, role);
      toast.success(`Access Authorized. Interface initialized for ${role}.`);
      navigate(`/${role}/dashboard`);
    } catch {
      toast.error('Identity Mismatch: Check credentials and retry uplink.');
    }
  };

  const isTeacher = role === 'teacher';
  const accentColor = isTeacher ? 'text-purple-400' : 'text-cyan-400';
  const glowClass = isTeacher ? 'glow-purple' : 'glow-cyan';
  const borderClass = isTeacher ? 'border-purple-500/30' : 'border-cyan-500/30';
  const bgAccent = isTeacher ? 'bg-purple-500/5' : 'bg-cyan-500/5';

  return (
    <div className="relative min-h-screen flex items-center justify-center noise-overlay bg-black px-6 overflow-hidden">
      
      {/* Viewport-Locked Animated Background with Grid */}
      <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <img 
          src={sentinelBg} 
          alt="System Backdrop" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[0.3] animate-slow-zoom"
          style={{ objectPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] animate-pan-bg opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
      </div>

      <div className="w-full max-w-[420px] relative z-10 space-y-10 py-10">
        {/* Back Navigation */}
        <button
          onClick={() => navigate('/')}
          className="group flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white transition-all cursor-pointer mx-auto"
        >
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <HiArrowLeft className="h-4 w-4" />
          </div>
          Return to Uplink
        </button>

        <div 
          onMouseMove={handleMouseMove}
          className={`glass-frosted rounded-[48px] p-12 border-white/5 relative overflow-hidden group transition-all duration-700 flex flex-col items-center text-center ${glowClass}`}
        >
          {/* Spotlight Effect */}
          <div 
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, ${isTeacher ? 'rgba(168,85,247,0.08)' : 'rgba(34,211,238,0.08)'}, transparent 40%)`
            }}
          />

          {/* Subtle Accent Glow */}
          <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] rounded-full opacity-10 -mr-32 -mt-32 pointer-events-none ${isTeacher ? 'bg-purple-500' : 'bg-cyan-500'}`} />
          
          <div className="relative z-10 mb-10 flex flex-col items-center space-y-6">
            <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl">
              <HiShieldCheck className={`h-8 w-8 ${accentColor}`} />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-white tracking-tighter leading-none uppercase">
                Secure <span className={isTeacher ? 'text-gradient-purple' : 'text-gradient-cyan'}>Login</span>
              </h1>
              <p className="text-[10px] font-black text-gray-500 tracking-[0.3em] uppercase opacity-60">System Authorized: {role}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="IDENTIFIER (EMAIL)"
                  className="w-full px-8 py-5 rounded-[24px] border border-white/5 bg-white/[0.02] text-white text-[11px] font-black tracking-[0.1em] placeholder:text-gray-700 outline-none focus:border-white/10 focus:bg-white/[0.04] transition-all text-center uppercase"
                />
              </div>

              <div className="relative group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="ACCESS KEY"
                  className="w-full px-8 py-5 rounded-[24px] border border-white/5 bg-white/[0.02] text-white text-[11px] font-black tracking-[0.1em] placeholder:text-gray-700 outline-none focus:border-white/10 focus:bg-white/[0.04] transition-all text-center uppercase"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              loading={isLoading} 
              className={`w-full py-5 rounded-[24px] font-black tracking-[0.3em] text-[10px] shadow-xl transition-all ${isTeacher ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gradient-to-r from-cyan-600 to-teal-600'}`}
              size="lg"
            >
              AUTHORIZE ACCESS
            </Button>
          </form>

          <div className="mt-10 flex items-center gap-2 text-[9px] font-black text-gray-700 tracking-[0.3em] uppercase">
            <HiLightningBolt className="h-3 w-3" /> Encrypted Session v1.0.4
          </div>
        </div>
      </div>
    </div>
  );
}

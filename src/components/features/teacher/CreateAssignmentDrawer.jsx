import { useState } from 'react';
import Button from '../../common/Button';
import toast from 'react-hot-toast';
import { HiLightningBolt, HiOutlineInformationCircle, HiX } from 'react-icons/hi';

export default function CreateAssignmentDrawer({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' });
  const [loading, setLoading] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400); // Wait for transition
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.dueDate) {
      toast.error('Title and due date are required for uplink.');
      return;
    }
    setLoading(true);
    try {
      await onSubmit(form);
      setShowFlash(true);
      setTimeout(() => {
        toast.success('System Update: Assignment module successfully initialized.');
        setForm({ title: '', description: '', dueDate: '' });
        setShowFlash(false);
        handleClose();
      }, 700); // Wait for flash animation
    } catch {
      toast.error('Uplink failed. Connection to core unstable.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen && !isClosing) return null;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-400 ease-out ${isClosing ? 'opacity-0' : 'opacity-100'}`} 
        onClick={handleClose} 
      />

      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] md:w-[540px] bg-[#0A0A0F] border-l border-white/10 z-[110] shadow-[-20px_0_80px_rgba(0,0,0,0.8)] flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${isClosing ? 'translate-x-full' : 'translate-x-0 drawer-slide-in'} ${showFlash ? 'flash-cyan' : ''}`}
      >
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 shrink-0">
          <h2 className="text-xl font-black text-white tracking-widest uppercase">Initialize Directive</h2>
          <button onClick={handleClose} className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-500 hover:text-white">
            <HiX className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto sleek-scroll p-8">
          <form id="drawer-form" onSubmit={handleSubmit} className="space-y-10">
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 mb-2 stagger-item">
              <HiOutlineInformationCircle className="h-6 w-6 text-purple-400 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-500 leading-relaxed italic">
                Assigning a new directive will automatically provision scanning resources for incoming transmissions and monitor for heuristic anomalies.
              </p>
            </div>

            <div className="space-y-8">
              <div className="relative group stagger-item" style={{ animationDelay: '50ms' }}>
                <label className="absolute -top-3 left-4 px-2 bg-[#0A0A0F] text-[10px] font-black uppercase tracking-widest text-purple-500 z-10 transition-colors">Directive Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. CORE-AI ETHICS REPORT"
                  className="w-full px-6 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-white text-base placeholder:text-gray-700 outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all group-hover:border-white/10"
                />
              </div>

              <div className="relative group stagger-item" style={{ animationDelay: '100ms' }}>
                <label className="absolute -top-3 left-4 px-2 bg-[#0A0A0F] text-[10px] font-black uppercase tracking-widest text-gray-600 z-10 transition-colors">Module Parameters</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Specify requirements, constraints, and research parameters..."
                  className="w-full px-6 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-white text-base placeholder:text-gray-700 outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all group-hover:border-white/10 resize-none"
                />
              </div>

              <div className="relative group stagger-item" style={{ animationDelay: '150ms' }}>
                <label className="absolute -top-3 left-4 px-2 bg-[#0A0A0F] text-[10px] font-black uppercase tracking-widest text-gray-600 z-10 transition-colors pointer-events-none">Hard Deadline</label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-gray-400 focus:text-white text-base outline-none focus:border-purple-500/50 focus:bg-white/[0.04] transition-all group-hover:border-white/10 [color-scheme:dark]"
                />
              </div>
            </div>
          </form>
        </div>

        <div className="p-8 border-t border-white/5 bg-[#0a0a0f] flex gap-4 justify-end shrink-0">
          <Button variant="ghost" onClick={handleClose} className="font-bold tracking-widest text-[10px]">
            ABORT
          </Button>
          <Button 
            form="drawer-form"
            type="submit" 
            variant="purple" 
            size="lg" 
            loading={loading}
            className="flex-1 py-4 font-black tracking-widest text-[10px] shadow-purple-500/20 hover:shadow-purple-500/40 transition-all hover:scale-[1.02]"
          >
            <HiLightningBolt className="h-4 w-4" />
            INITIALIZE DIRECTIVE
          </Button>
        </div>
      </div>
    </>
  );
}

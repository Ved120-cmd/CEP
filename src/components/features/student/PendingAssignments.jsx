import { useState, useRef } from 'react';
import Badge from '../../common/Badge';
import Button from '../../common/Button';
import ProgressBar from '../../common/ProgressBar';
import { HiCalendar, HiUpload, HiOutlineArrowCircleRight, HiDocumentText, HiCheckCircle } from 'react-icons/hi';

function AssignmentCard({ a, onUpload }) {
  const [status, setStatus] = useState('idle'); // idle, fileSelected, uploading, authenticated
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    if (selected.size > 10 * 1024 * 1024) {
      setError('File exceeds 10MB limit');
      setFile(null);
      return;
    }
    setError('');
    setFile(selected);
    setStatus('fileSelected');
  };

  const handleConfirm = () => {
    setStatus('uploading');
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus('authenticated');
        setTimeout(() => {
          onUpload(a, file);
        }, 1200);
      }
    }, 100);
  };

  return (
    <div className="bg-white/[0.02] backdrop-blur-2xl rounded-2xl border border-white/5 group p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] hover:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.5),0_0_30px_rgba(34,211,238,0.1)] w-full block stagger-item">
      <div className="relative z-10 space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2.5 w-full">
            <h3 className="text-lg font-black text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors uppercase break-words w-full">{a.title}</h3>
            <div className="flex items-center gap-2.5 text-[10px] font-black text-gray-500 tracking-[0.3em] uppercase">
              <HiCalendar className="h-3 w-3 shrink-0" />
              <span>Deadline: <span className="text-white/60">{a.dueDate}</span></span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-400/80 leading-loose tracking-wide font-medium line-clamp-3">
          {a.description}
        </p>
      </div>

      <div className="relative z-10 flex flex-col pt-8 mt-8 border-t border-white/5 gap-4">
        <div className="flex items-center justify-between mb-2">
          {status !== 'authenticated' ? (
            <div className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Awaiting Uplink
            </div>
          ) : (
            <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Authenticated
            </div>
          )}
        </div>

        {status === 'idle' && (
          <Button 
            variant="cyan" 
            size="lg" 
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-4 font-black tracking-[0.3em] text-[10px] shadow-lg shadow-cyan-500/10"
          >
            <HiUpload className="h-4 w-4" />
            BEGIN UPLOAD
          </Button>
        )}

        {status === 'fileSelected' && (
          <>
            <Button 
              variant="cyan" 
              size="lg" 
              onClick={handleConfirm}
              className="w-full py-4 font-black tracking-[0.3em] text-[10px]"
            >
              <HiUpload className="h-4 w-4" />
              CONFIRM UPLOAD
            </Button>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <HiDocumentText className="text-cyan-400 h-5 w-5 shrink-0" />
              <div className="text-sm font-semibold truncate text-white min-w-0">{file.name}</div>
              <div className="text-xs text-gray-400 whitespace-nowrap ml-auto">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
            </div>
          </>
        )}

        {status === 'uploading' && (
          <div className="w-full flex flex-col gap-3 py-2">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">
              <span>Transmitting...</span>
              <span>{progress}%</span>
            </div>
            <ProgressBar value={progress} max={100} color="bg-cyan-500 shadow-cyan-500/30" />
          </div>
        )}

        {status === 'authenticated' && (
          <div className="w-full py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center gap-2 text-emerald-400 font-bold text-xs tracking-widest uppercase">
            <HiCheckCircle className="h-4 w-4" /> Uplink Success
          </div>
        )}

        {error && <div className="text-red-400 text-xs font-semibold mt-1 text-center bg-red-500/10 p-2 rounded-lg">{error}</div>}

        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          accept=".pdf,.docx,.txt" 
          onChange={handleFileChange} 
        />
      </div>
    </div>
  );
}

export default function PendingAssignments({ assignments, onUpload }) {
  if (!assignments.length) {
    return (
      <div className="text-center py-20 bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-dashed border-white/5 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-cyan-500/5 flex items-center justify-center mx-auto mb-4 border border-cyan-500/10">
          <HiOutlineArrowCircleRight className="h-7 w-7 text-cyan-500/30" />
        </div>
        <p className="text-gray-500 font-medium tracking-wide italic text-sm leading-relaxed">Protocol Complete: No pending assignments detected.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white tracking-widest flex items-center gap-4 uppercase">
          <span className="w-1 h-10 bg-cyan-500 rounded-full" />
          Pending Assignments
        </h2>
        <div className="px-5 py-2 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 hidden sm:block">
          {assignments.length} Action Required
        </div>
      </div>

      <div className="grid gap-7 grid-cols-1 lg:grid-cols-2 lg:gap-10">
        {assignments.map((a) => (
          <AssignmentCard key={a.id} a={a} onUpload={onUpload} />
        ))}
      </div>
    </div>
  );
}

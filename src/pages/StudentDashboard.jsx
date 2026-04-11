import { useEffect } from 'react';
import useAuthStore from '../store/authStore';
import useAssignmentStore from '../store/assignmentStore';
import PendingAssignments from '../components/features/student/PendingAssignments';
import SubmittedAssignments from '../components/features/student/SubmittedAssignments';
import { CardSkeleton } from '../components/common/Skeleton';
import toast from 'react-hot-toast';
import { HiDocumentText, HiUpload, HiCheckCircle, HiFingerPrint, HiLightningBolt } from 'react-icons/hi';

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const { assignments, submissions, isLoading, fetchAssignments, fetchStudentSubmissions, uploadSubmission } = useAssignmentStore();

  useEffect(() => {
    fetchAssignments();
    if (user) fetchStudentSubmissions(user.id);
  }, []);

  const submittedIds = submissions.map((s) => s.assignmentId);
  const pending = assignments.filter((a) => !submittedIds.includes(a.id));

  // updated handler format because PendingAssignments now triggers onUpload(assignment, file)
  const handleUpload = async (assignment, selectedFile) => {
    try {
      await uploadSubmission(assignment.id, user.id, selectedFile);
      toast.success('Integrity scan submitted successfully!');
      fetchStudentSubmissions(user.id);
    } catch {
      toast.error('Connection failure. Please retry uplink.');
    }
  };

  return (
    <div className="space-y-20 pb-24">
      
      {/* ── Header Zone ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/5 pb-14">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
            <HiLightningBolt className="h-3 w-3" /> System Operational
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter leading-tight">
            Welcome, <span className="text-gradient-cyan">{user?.name?.split(' ')[0]}</span>.
            <span className="block text-sm font-light text-white/40 mt-4 tracking-[0.2em] uppercase leading-relaxed">Student Terminal — Integrity Interface</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6 glass-frosted px-8 py-5 rounded-2xl border-white/5 mx-auto md:mx-0 w-full md:w-auto">
           <div className="text-right space-y-1 flex-1">
             <p className="text-[10px] uppercase tracking-[0.4em] text-gray-600 font-black">Identity Verified</p>
             <p className="text-sm font-black text-white tracking-tight truncate max-w-[220px]">{user?.email}</p>
           </div>
           <div className="w-12 h-12 rounded-xl bg-cyan-500/5 flex items-center justify-center border border-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.1)] shrink-0">
             <HiFingerPrint className="h-6 w-6 text-cyan-400" />
           </div>
        </div>
      </div>

      {/* ── Metrics Zone ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
        {[
          { label: 'Assigned Tasks', value: assignments.length, icon: HiDocumentText, color: 'cyan', desc: 'Active directives' },
          { label: 'Active Uplinks', value: pending.length, icon: HiUpload, color: 'blue', desc: 'Awaiting sync' },
          { label: 'Validated Reports', value: submissions.length, icon: HiCheckCircle, color: 'emerald', desc: 'Scan complete' },
        ].map((stat, i) => (
          <div key={i} className="bg-white/[0.02] backdrop-blur-2xl rounded-2xl p-10 border border-white/5 group relative overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[100px] rounded-full opacity-10 transition-all duration-700 group-hover:opacity-30 group-hover:scale-150 ${
              stat.color === 'cyan' ? 'bg-cyan-500' : stat.color === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'
            }`} />
            
            <div className="relative z-10 flex flex-col space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-500">{stat.label}</p>
                <stat.icon className={`h-5 w-5 opacity-40 group-hover:opacity-100 transition-opacity duration-500 ${
                  stat.color === 'cyan' ? 'text-cyan-400' : stat.color === 'emerald' ? 'text-emerald-400' : 'text-indigo-400'
                }`} />
              </div>
              <div className="space-y-1.5">
                <p className="text-3xl font-black text-white tracking-tighter tabular-nums">{stat.value.toString().padStart(2, '0')}</p>
                <p className="text-[10px] text-gray-600 font-black tracking-widest uppercase leading-relaxed">{stat.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Active Assignments Zone ── */}
      <div className="space-y-20">
        {isLoading ? (
          <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="stagger-children space-y-20">
            <PendingAssignments
              assignments={pending}
              onUpload={handleUpload}
            />
            
            {/* ── History Zone ── */}
            <div className="mt-16 pt-14 border-t border-white/5">
              <SubmittedAssignments submissions={submissions} assignments={assignments} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import Badge from '../../common/Badge';
import Button from '../../common/Button';
import { HiCalendar, HiDocumentText, HiUserGroup, HiOutlineTemplate, HiShieldExclamation, HiCheckCircle } from 'react-icons/hi';

export default function AssignmentList({ assignments, submissions = [], onViewSubmissions }) {
  if (!assignments.length) {
    return (
      <div className="text-center py-20 bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-dashed border-white/5 flex flex-col items-center animate-fade-in">
        <div className="w-14 h-14 rounded-full bg-cyan-500/5 flex items-center justify-center mx-auto mb-4 border border-cyan-500/10">
          <HiOutlineTemplate className="h-7 w-7 text-cyan-500/30" />
        </div>
        <p className="text-gray-500 font-medium tracking-wide italic text-sm leading-relaxed">Archive Empty: No assignments have been initialized.</p>
      </div>
    );
  }

  const hasAnomaly = (assignmentId) => {
    const assignmentSubmissions = submissions.filter(s => s.assignmentId === assignmentId);
    return assignmentSubmissions.some(s => s.similarityScore !== null && s.similarityScore > 40);
  };

  return (
    <div className="grid gap-7 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      {assignments.map((a, index) => {
        const isAnomaly = hasAnomaly(a.id);
        
        return (
          <div key={a.id} className="bg-white/[0.03] backdrop-blur-md rounded-2xl p-10 border border-white/5 group relative overflow-hidden flex flex-col justify-between transition-transform duration-500 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(34,211,238,0.1)] stagger-item" style={{ animationDelay: `${index * 50}ms` }}>
            <div className="relative z-10 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/5 border border-cyan-500/10 flex items-center justify-center shrink-0 transition-all">
                  <HiDocumentText className="h-5 w-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
                
                {isAnomaly ? (
                  <div className="px-3.5 py-1.5 rounded-lg bg-red-500/5 text-red-400 border border-red-500/10 text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-1.5 shrink-0 animate-pulse">
                    <HiShieldExclamation className="h-3 w-3" />
                    Anomaly Detected
                  </div>
                ) : (
                  <div className="px-3.5 py-1.5 rounded-lg bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-1.5 shrink-0">
                    <HiCheckCircle className="h-3 w-3" />
                    Clear Status
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-black text-white group-hover:text-cyan-400 transition-colors tracking-tight leading-snug uppercase truncate">{a.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-3 leading-loose font-medium tracking-wide">{a.description}</p>
              </div>
            </div>

            <div className="relative z-10 space-y-5 pt-8 border-t border-white/5 mt-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">
                  <HiCalendar className="h-3 w-3" />
                  Deadline: <span className="text-white/60">{a.dueDate}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-700 uppercase tracking-[0.3em]">
                  <HiCalendar className="h-3 w-3 opacity-40" />
                  Created: <span className="text-gray-500">{a.createdAt}</span>
                </div>
              </div>

              <Button 
                variant="cyan" 
                className="w-full py-3.5 font-black tracking-[0.3em] text-[10px] shadow-lg shadow-cyan-500/10 transition-transform duration-300 hover:scale-[1.02]" 
                onClick={() => onViewSubmissions(a.id)}
              >
                <HiUserGroup className="h-4 w-4" />
                ACCESS SUBMISSIONS
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

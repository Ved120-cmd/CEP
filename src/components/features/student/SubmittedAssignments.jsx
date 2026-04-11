import { useState, useEffect } from 'react';
import Badge from '../../common/Badge';
import ProgressBar from '../../common/ProgressBar';
import Button from '../../common/Button';
import { HiDocumentText, HiCheckCircle, HiClock, HiOutlineDocumentSearch, HiChevronDown, HiChevronUp, HiDownload } from 'react-icons/hi';

export default function SubmittedAssignments({ submissions, assignments }) {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    // 1200ms simulated delay for shimmer effects
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const getAssignmentTitle = (id) => assignments.find((a) => a.id === id)?.title || 'Unknown';

  const toggleExpand = (id) => setExpandedId(expandedId === id ? null : id);

  const filters = ['All', 'Authenticated', 'In Progress', 'Flagged'];
  
  const filteredSubmissions = submissions.filter(s => {
    if (filter === 'All') return true;
    if (filter === 'In Progress') return s.status !== 'reviewed';
    if (filter === 'Flagged') return s.status === 'reviewed' && s.similarityScore > 20;
    if (filter === 'Authenticated') return s.status === 'reviewed' && (s.similarityScore === null || s.similarityScore <= 20);
    return true;
  });

  if (!submissions.length && !loading) {
    return (
      <div className="text-center py-20 bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-dashed border-white/5 flex flex-col items-center animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-gray-500/5 flex items-center justify-center mx-auto mb-4 border border-white/5">
          <HiOutlineDocumentSearch className="h-7 w-7 text-gray-500/30" />
        </div>
        <p className="text-gray-500 font-medium tracking-wide text-sm leading-relaxed">No transmissions detected yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <h2 className="text-2xl font-black text-white tracking-widest flex items-center gap-4 uppercase">
          <span className="w-1 h-10 bg-gray-600 rounded-full" />
          Submission Log
        </h2>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-[20px] text-xs font-bold transition-all duration-300 cursor-pointer ${
                filter === f 
                  ? 'bg-[#00E5CC] text-[#0A0A0F] border border-[#00E5CC]' 
                  : 'bg-transparent text-white/50 border border-white/15 hover:border-white/30 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          [1, 2, 3].map(i => (
             <div key={i} className="bg-white/[0.02] rounded-2xl h-36 w-full skeleton-shimmer border border-white/5" />
          ))
        ) : filteredSubmissions.length === 0 ? (
          <div className="text-center py-10 text-gray-500 font-medium italic text-sm">No submissions match the active filter.</div>
        ) : (
          filteredSubmissions.map((s, index) => (
            <div key={s.id} className="bg-white/[0.02] backdrop-blur-2xl rounded-2xl p-0 overflow-hidden border border-white/5 transition-transform duration-500 hover:border-white/10 stagger-item" style={{ animationDelay: `${index * 40}ms` }}>
              <div className="flex flex-col lg:flex-row">
                <div className="flex-1 p-8 lg:p-10 space-y-7 relative group cursor-pointer" onClick={() => toggleExpand(s.id)}>
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-colors shrink-0">
                      <HiDocumentText className="h-6 w-6 text-gray-500 group-hover:text-gray-300 transition-colors" />
                    </div>
                    <div className="space-y-1 min-w-0 pr-8">
                      <h3 className="text-base font-black text-white tracking-tight uppercase leading-normal truncate group-hover:text-cyan-400 transition-colors">{getAssignmentTitle(s.assignmentId)}</h3>
                      <p className="text-[10px] text-gray-600 font-black tracking-[0.2em] uppercase opacity-60 truncate">{s.fileName}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8 sm:gap-12 flex-wrap">
                    <div className="space-y-3">
                      <p className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-black">Transmission Status</p>
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] border ${
                        s.status === 'reviewed' ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/10' : 'bg-amber-500/5 text-amber-400 border-amber-500/10 animate-pulse'
                      }`}>
                        {s.status === 'reviewed' ? <><HiCheckCircle className="h-3.5 w-3.5" /> Authenticated</> : <><HiClock className="h-3.5 w-3.5" /> In Progress</>}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[9px] uppercase tracking-[0.4em] text-gray-600 font-black">Sync Timestamp</p>
                      <p className="text-[11px] font-black text-white/50 tracking-widest uppercase">{s.submittedAt}</p>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-96 bg-white/[0.01] border-l border-white/5 p-8 lg:p-10 flex items-center justify-between transition-colors relative z-0 border-t lg:border-t-0 cursor-pointer group" onClick={() => toggleExpand(s.id)}>
                   <div className="flex-1 space-y-4 pr-6">
                     <div className="flex items-center justify-between">
                       <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 font-black">Integrity Heuristic</span>
                       <div className={`text-sm font-black tracking-tighter ${
                         s.similarityScore === null ? 'text-gray-600' :
                         s.similarityScore > 50 ? 'text-red-400' :
                         s.similarityScore > 20 ? 'text-amber-400' : 'text-emerald-400'
                       }`}>
                         {s.similarityScore !== null ? `${s.similarityScore}% MATCH` : 'ANALYZING...'}
                       </div>
                     </div>
                     {s.similarityScore === null ? (
                       <div className="h-2 rounded-full w-full bg-white/5 skeleton-shimmer" />
                     ) : (
                       <ProgressBar 
                         value={s.similarityScore || 0} 
                         showLabel={false} 
                         className="h-2 rounded-full"
                       />
                     )}
                     <p className="text-[10px] text-gray-600 font-black tracking-widest uppercase opacity-60 leading-loose line-clamp-2">
                        {s.similarityScore === null ? 'Engine initialization in progress...' : 
                        s.similarityScore > 50 ? 'Critical match detected. Review archive.' : 
                        s.similarityScore > 20 ? 'Baseline variance identified.' : 'No significant match records found.'}
                     </p>
                   </div>
                   <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 shrink-0 text-white group-hover:bg-[#00E5CC]/10 group-hover:text-[#00E5CC] group-hover:border-[#00E5CC]/20 transition-all">
                     {expandedId === s.id ? <HiChevronUp className="h-5 w-5" /> : <HiChevronDown className="h-5 w-5" />}
                   </div>
                </div>
              </div>
              
              {/* Drawer Content */}
              <div className={`transition-all duration-300 ease-in-out overflow-hidden bg-[#0A0A0F] ${expandedId === s.id ? 'max-h-96 border-t border-white/5 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-8 lg:p-10 flex flex-col md:flex-row gap-10 items-start border-t border-white/5">
                   <div className="flex-1 space-y-6 w-full max-w-lg">
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Heuristic Breakdown</p>
                     
                     <div className="space-y-4">
                       <div className="flex items-center gap-4">
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest w-28 shrink-0">Global Index</span>
                         <div className="flex-1 bg-white/5 rounded-full h-2.5 overflow-hidden">
                           <div className="bg-amber-400 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: s.similarityScore ? `${Math.max(s.similarityScore - 15, 0)}%` : '0%' }} />
                         </div>
                       </div>
                       <div className="flex items-center gap-4">
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest w-28 shrink-0">Internal Arc</span>
                         <div className="flex-1 bg-white/5 rounded-full h-2.5 overflow-hidden">
                           <div className="bg-cyan-400 h-full rounded-full transition-all duration-1000 ease-out delay-100" style={{ width: s.similarityScore ? `${Math.min(s.similarityScore, 15)}%` : '0%' }} />
                         </div>
                       </div>
                       <div className="flex items-center gap-4">
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest w-28 shrink-0">Authored</span>
                         <div className="flex-1 bg-white/5 rounded-full h-2.5 overflow-hidden">
                           <div className="bg-emerald-400 h-full rounded-full transition-all duration-1000 ease-out delay-200" style={{ width: s.similarityScore ? `${100 - s.similarityScore}%` : '100%' }} />
                         </div>
                       </div>
                     </div>
                   </div>
                   
                   <div className="w-full md:w-auto shrink-0 flex items-center justify-end mt-4 md:mt-0 lg:ml-auto">
                     <Button variant="outline" className="w-full md:w-auto px-6 py-3 font-bold tracking-[0.2em] text-[10px]">
                       <HiDownload className="h-4 w-4 mr-2" />
                       DOWNLOAD REPORT
                     </Button>
                   </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

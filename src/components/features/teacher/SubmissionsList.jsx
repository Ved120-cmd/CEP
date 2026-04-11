import { useState } from 'react';
import Badge from '../../common/Badge';
import { HiDocumentText, HiCalendar, HiOutlineFolderOpen, HiSearch, HiSortAscending, HiSortDescending } from 'react-icons/hi';

export default function SubmissionsList({ submissions, assignments }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('submittedAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const getAssignmentTitle = (id) => assignments.find((a) => a.id === id)?.title || 'Unknown';

  const filtered = submissions.filter(s => {
    const query = searchQuery.toLowerCase();
    return s.studentName.toLowerCase().includes(query) ||
           s.studentId.toLowerCase().includes(query) ||
           s.fileName.toLowerCase().includes(query) ||
           getAssignmentTitle(s.assignmentId).toLowerCase().includes(query);
  });

  const sortedSubmissions = [...filtered].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    
    if (sortField === 'assignment') {
      valA = getAssignmentTitle(a.assignmentId).toLowerCase();
      valB = getAssignmentTitle(b.assignmentId).toLowerCase();
    } else if (sortField === 'studentName') {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <HiSortAscending className="inline ml-1" /> : <HiSortDescending className="inline ml-1" />;
  };

  return (
    <div className="space-y-6 animate-fade-in shadow-[0_0_50px_-12px_rgba(34,211,238,0.05)]">
       {/* Search Bar */}
       <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4 focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all backdrop-blur-xl">
         <HiSearch className="h-5 w-5 text-gray-500" />
         <input 
           type="text" 
           placeholder="Search Candidate, ID, or Upload Hash..." 
           value={searchQuery}
           onChange={(e) => setSearchQuery(e.target.value)}
           className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-gray-600 font-mono"
         />
       </div>

       {sortedSubmissions.length === 0 ? (
         <div className="text-center py-20 bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-dashed border-white/5 flex flex-col items-center">
           <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10 text-gray-600">
             <HiOutlineFolderOpen className="h-7 w-7" />
           </div>
           <p className="text-gray-500 font-medium tracking-wide text-sm leading-relaxed">Protocol Neutral: No transmissions match query.</p>
         </div>
       ) : (
         <div className="bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden overflow-x-auto relative">
           <table className="w-full text-left text-sm whitespace-nowrap">
             <thead className="bg-[#0A0A0F]/80 border-b border-white/10 text-[10px] font-black uppercase tracking-[0.25em] text-gray-500">
               <tr>
                 <th className="px-8 py-5 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('studentName')}>Identity <SortIcon field="studentName" /></th>
                 <th className="px-8 py-5 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('assignment')}>Module Vector <SortIcon field="assignment" /></th>
                 <th className="px-8 py-5 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('fileName')}>Uplink Hash <SortIcon field="fileName" /></th>
                 <th className="px-8 py-5 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('submittedAt')}>Timestamp <SortIcon field="submittedAt" /></th>
                 <th className="px-8 py-5 cursor-pointer hover:text-white transition-colors text-right" onClick={() => handleSort('status')}>Status <SortIcon field="status" /></th>
               </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
               {sortedSubmissions.map((s, index) => (
                 <tr key={s.id} className="hover:bg-white/[0.04] transition-colors group stagger-item" style={{ animationDelay: `${index * 30}ms` }}>
                   <td className="px-8 py-4">
                     <div className="flex items-center gap-4">
                       <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/80 to-indigo-600/80 border border-blue-400/20 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-blue-500/20 shrink-0">
                         {s.studentName.charAt(0)}
                       </div>
                       <div>
                         <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">{s.studentName}</div>
                         <div className="text-[10px] text-gray-500 font-mono mt-0.5">ID: {s.studentId.substring(0, 8)}</div>
                       </div>
                     </div>
                   </td>
                   <td className="px-8 py-4 text-gray-300 font-medium">
                     {getAssignmentTitle(s.assignmentId)}
                   </td>
                   <td className="px-8 py-4">
                     <div className="flex items-center gap-2 font-mono text-xs text-gray-500 bg-white/[0.02] px-2 py-1.5 rounded-lg border border-white/5 w-fit">
                       <HiDocumentText className="h-4 w-4 shrink-0 text-gray-600 group-hover:text-cyan-500/80 transition-colors" />
                       {s.fileName}
                     </div>
                   </td>
                   <td className="px-8 py-4">
                     <div className="flex items-center gap-2 text-[11px] font-medium text-gray-500 tracking-wider">
                       <HiCalendar className="h-4 w-4 opacity-40 shrink-0" />
                       {s.submittedAt}
                     </div>
                   </td>
                   <td className="px-8 py-4 text-right">
                     <Badge 
                       variant={s.status === 'reviewed' ? 'success' : 'cyan'} 
                       className={`text-[9px] ${s.status === 'reviewed' ? '' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 animate-pulse'}`}
                     >
                       {s.status.toUpperCase()}
                     </Badge>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
       )}
    </div>
  );
}

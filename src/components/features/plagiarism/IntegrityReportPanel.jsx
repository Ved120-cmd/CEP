import Badge from '../../common/Badge';
import ProgressBar from '../../common/ProgressBar';
import Button from '../../common/Button';
import { HiShieldCheck, HiExclamation, HiOutlineShieldExclamation, HiDocumentReport } from 'react-icons/hi';

export default function IntegrityReportPanel({ data, searchQuery = '' }) {
  const getFlagConfig = (flag) => {
    switch (flag) {
      case 'high': return { variant: 'indigo', label: 'HIGH RISK', icon: HiExclamation };
      case 'medium': return { variant: 'cyan', label: 'MODERATE', icon: HiExclamation };
      case 'low': return { variant: 'success', label: 'VALIDATED', icon: HiShieldCheck };
      default: return { variant: 'default', label: 'NEUTRAL', icon: HiShieldCheck };
    }
  };

  const getScoreColor = (score) => {
    if (score > 50) return 'text-red-400';
    if (score > 20) return 'text-amber-400';
    return 'text-emerald-400';
  };

  const filtered = data.filter((item) =>
    !searchQuery ||
    item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.assignmentTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Focus only on high/moderate anomalies, or show all if specifically searched
  const anomalies = filtered.filter(item => item.flag === 'high' || item.flag === 'medium' || searchQuery);

  if (!anomalies.length) {
    return (
      <div className="text-center py-24 bg-white/[0.02] backdrop-blur-sm rounded-2xl border border-dashed border-emerald-500/20 flex flex-col items-center shadow-[0_0_50px_-12px_rgba(16,185,129,0.05)] animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-500/5 flex items-center justify-center mx-auto mb-5 border border-emerald-500/20 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
          <HiShieldCheck className="h-8 w-8" />
        </div>
        <p className="text-emerald-400/80 font-black tracking-[0.2em] uppercase text-sm leading-relaxed mb-2">Integrity Maintained</p>
        <p className="text-gray-500 text-xs italic">No high-risk anomalies detected in the current query subset.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-up">
      {anomalies.map((item, index) => {
        const flagCfg = getFlagConfig(item.flag);
        const FlagIcon = flagCfg.icon;
        
        return (
          <div 
            key={item.submissionId} 
            className="group bg-white/[0.03] backdrop-blur-md rounded-2xl p-8 border border-white/5 transition-all duration-500 hover:bg-white/[0.05] hover:border-white/10 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] stagger-item flex flex-col justify-between"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div>
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center text-white text-lg font-black shadow-lg">
                  {item.studentName.charAt(0)}
                </div>
                <div className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.2em] border ${
                  item.flag === 'high' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                  item.flag === 'medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                }`}>
                  <FlagIcon className="h-3 w-3" />
                  {flagCfg.label}
                </div>
              </div>

              <div className="space-y-1 mb-8">
                <h4 className="font-black text-lg text-white group-hover:text-cyan-400 transition-colors truncate">{item.studentName}</h4>
                <p className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase truncate">Vector: {item.assignmentTitle}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Match Coefficient</p>
                  <span className={`text-xl font-black tabular-nums transition-colors ${getScoreColor(item.similarityScore)}`}>
                    {item.similarityScore}%
                  </span>
                </div>
                <ProgressBar 
                  value={item.similarityScore} 
                  className="h-2.5 rounded-full bg-white/5" 
                  color={item.similarityScore > 50 ? 'bg-red-500' : item.similarityScore > 20 ? 'bg-amber-400' : 'bg-emerald-400'}
                  showLabel={false} 
                />
              </div>

              {item.sources.length > 0 && (
                <div className="space-y-3 mb-8">
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-600">Origin Sources</p>
                  <div className="flex flex-wrap gap-2 font-mono">
                    {item.sources.slice(0, 3).map((src, i) => (
                      <span key={i} className="text-[9px] bg-[#0A0A0F] border border-white/10 text-gray-400 py-1.5 px-2.5 rounded-md truncate max-w-[140px]">
                        {src}
                      </span>
                    ))}
                    {item.sources.length > 3 && (
                      <span className="text-[9px] bg-white/5 text-gray-500 py-1.5 px-2 rounded-md">
                        +{item.sources.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Button variant="outline" className="w-full py-3.5 text-[10px] font-black tracking-[0.2em] border-white/10 hover:bg-white/5 text-gray-300">
              <HiDocumentReport className="h-4 w-4 mr-2 opacity-50 block" />
              REVIEW FULL REPORT
            </Button>
          </div>
        );
      })}
    </div>
  );
}

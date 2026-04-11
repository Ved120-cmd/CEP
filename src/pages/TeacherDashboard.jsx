import { useEffect, useState } from 'react';
import useAssignmentStore from '../store/assignmentStore';
import AssignmentList from '../components/features/teacher/AssignmentList';
import CreateAssignmentDrawer from '../components/features/teacher/CreateAssignmentDrawer';
import SubmissionsList from '../components/features/teacher/SubmissionsList';
import IntegrityReportPanel from '../components/features/plagiarism/IntegrityReportPanel';
import Button from '../components/common/Button';
import SearchBar from '../components/common/SearchBar';
import { CardSkeleton, TableSkeleton } from '../components/common/Skeleton';
import { HiPlus, HiDocumentText, HiUserGroup, HiShieldExclamation, HiExclamation, HiFingerPrint, HiLightningBolt } from 'react-icons/hi';
import useAuthStore from '../store/authStore';

export default function TeacherDashboard() {
  const { user } = useAuthStore();
  const { assignments, submissions, plagiarismData, isLoading, fetchAssignments, fetchSubmissions, fetchPlagiarismData, createAssignment } = useAssignmentStore();
  const [createModal, setCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState('assignments');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchAssignments();
    fetchSubmissions();
    fetchPlagiarismData();
  }, []);

  const highRiskCount = plagiarismData.filter((d) => d.flag === 'high').length;

  const tabs = [
    { id: 'assignments', label: 'Directives', icon: HiDocumentText },
    { id: 'submissions', label: 'Transmission Log', icon: HiUserGroup },
    { id: 'plagiarism', label: 'Integrity Report', icon: HiShieldExclamation },
  ];

  return (
    <div className="space-y-20 pb-24">
      
      {/* ── Header Zone ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/5 pb-14">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/10 text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
            <HiLightningBolt className="h-3 w-3" /> Secure Access Layer
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter leading-tight">
            Teacher <span className="text-gradient-cyan">Console</span>.
            <span className="block text-sm font-light text-white/40 mt-4 tracking-[0.2em] uppercase leading-relaxed">Level 4 Clearance — Integrity Oversight Active</span>
          </h1>
        </div>
        
        <Button 
          variant="cyan" 
          size="lg" 
          onClick={() => setCreateModal(true)}
          className="px-10 py-5 font-black tracking-[0.3em] text-[10px] h-fit rounded-xl shadow-lg shadow-cyan-500/10 transition-transform duration-300 hover:scale-105"
        >
          <HiPlus className="h-4 w-4" /> NEW DIRECTIVE
        </Button>
      </div>

      {/* ── Metrics Zone ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
        {[
          { label: 'Active Directives', value: assignments.length, icon: HiDocumentText, color: 'cyan', desc: 'Resource allocation active' },
          { label: 'Sub-Transmissions', value: submissions.length, icon: HiUserGroup, color: 'blue', desc: 'Secure uplink records' },
          { label: 'Heuristic Anomalies', value: highRiskCount, icon: HiExclamation, color: 'indigo', desc: 'Critical integrity match' },
        ].map((stat, i) => (
          <div key={i} className="bg-white/[0.03] backdrop-blur-md rounded-2xl p-10 border border-white/5 group relative overflow-hidden transition-transform duration-500 hover:scale-[1.03] hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]">
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[100px] rounded-full opacity-10 transition-all duration-700 group-hover:opacity-30 group-hover:scale-150 ${
              stat.color === 'cyan' ? 'bg-cyan-500' : stat.color === 'blue' ? 'bg-blue-500' : 'bg-indigo-500'
            }`} />
            
            <div className="relative z-10 flex flex-col space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-500">{stat.label}</p>
                <stat.icon className={`h-5 w-5 opacity-40 group-hover:opacity-100 transition-opacity duration-500 ${
                  stat.color === 'cyan' ? 'text-cyan-400' : stat.color === 'blue' ? 'text-blue-400' : 'text-indigo-400'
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

      {/* ── Console Navigation Zone ── */}
      <div className="space-y-12 mt-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-1.5 p-1.5 bg-white/[0.02] border border-white/5 rounded-xl w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-500 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_20px_rgba(34,211,238,0.1)]'
                    : 'text-gray-600 hover:text-gray-400'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'plagiarism' && (
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="SEARCH CANDIDATE OR VECTOR..."
              className="w-full lg:max-w-md font-mono"
            />
          )}
        </div>

        {/* Content Area */}
        <div className="animate-fade-up">
          {isLoading ? (
            activeTab === 'assignments' ? (
              <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
              </div>
            ) : (
              <div className="bg-white/[0.03] backdrop-blur-md rounded-2xl p-10 border border-white/5"><TableSkeleton rows={8} /></div>
            )
          ) : (
            <div className="stagger-children">
              {activeTab === 'assignments' && (
                <AssignmentList 
                  assignments={assignments} 
                  submissions={submissions}
                  onViewSubmissions={(id) => { fetchSubmissions(id); setActiveTab('submissions'); }} 
                />
              )}
              {activeTab === 'submissions' && (
                  <SubmissionsList submissions={submissions} assignments={assignments} />
              )}
              {activeTab === 'plagiarism' && (
                  <IntegrityReportPanel data={plagiarismData} searchQuery={searchQuery} />
              )}
            </div>
          )}
        </div>
      </div>

      {/* System Initialization Modal */}
      <CreateAssignmentDrawer
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
        onSubmit={createAssignment}
      />
    </div>
  );
}

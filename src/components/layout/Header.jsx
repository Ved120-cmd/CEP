import useAuthStore from '../../store/authStore';
import ThemeToggle from '../common/ThemeToggle';
import Badge from '../common/Badge';
import { HiMenuAlt2 } from 'react-icons/hi';

export default function Header({ onToggleSidebar }) {
  const { user, role } = useAuthStore();

  return (
    <header className="h-20 bg-black/20 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-30 flex items-center justify-between px-10">
      <div className="flex items-center gap-6">
        <button
          onClick={onToggleSidebar}
          className="p-3 rounded-xl text-gray-500 hover:bg-white/5 hover:text-gray-300 transition-all lg:hidden cursor-pointer"
        >
          <HiMenuAlt2 className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-[0.2em] leading-none">
            {role} <span className="text-gray-600">Dashboard</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <ThemeToggle />
        <div className="w-px h-8 bg-white/5" />
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-black text-gray-200 tracking-tight">{user?.name}</p>
            <div className="flex justify-end mt-1">
              <Badge variant={role === 'teacher' ? 'purple' : 'info'} className="text-[9px] py-0.5 px-2 font-black uppercase tracking-widest border-none">
                {role}
              </Badge>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-black ring-1 ring-white/10 shadow-lg shadow-indigo-500/20">
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}

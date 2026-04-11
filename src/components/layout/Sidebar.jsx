import { NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { HiViewGrid, HiLogout, HiShieldCheck, HiDocumentText, HiChartBar, HiCog } from 'react-icons/hi';

const studentMenu = [
  { label: 'Dashboard', icon: HiViewGrid, path: '/student/dashboard' },
  { label: 'Assignments', icon: HiDocumentText, path: '/student/assignments' },
  { label: 'Reports', icon: HiChartBar, path: '/student/reports' },
  { label: 'Settings', icon: HiCog, path: '/student/settings' },
];

const teacherMenu = [
  { label: 'Dashboard', icon: HiViewGrid, path: '/teacher/dashboard' },
  { label: 'Assignments', icon: HiDocumentText, path: '/teacher/assignments' },
  { label: 'Reports', icon: HiChartBar, path: '/teacher/reports' },
  { label: 'Settings', icon: HiCog, path: '/teacher/settings' },
];

export default function Sidebar({ collapsed = false }) {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();
  const menu = role === 'teacher' ? teacherMenu : studentMenu;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <aside
        className={`hidden sm:flex h-screen bg-[#0a0a0f] flex-col transition-all duration-300 z-50 overflow-y-auto overflow-x-hidden custom-scrollbar border-r border-white/5 shrink-0 ${
          collapsed ? 'w-12' : 'w-12 lg:w-[220px]'
        }`}
      >
        {/* Logo */}
        <div className="h-24 flex items-center justify-center lg:justify-start lg:px-6 border-b border-white/5 shrink-0 group cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/20">
            <HiShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className={`font-black text-xl text-white tracking-widest uppercase ml-4 hidden ${collapsed ? 'lg:hidden' : 'lg:block'}`}>
            PLAGI<span className="text-cyan-500">GUARD</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-5 flex flex-col items-center lg:items-stretch lg:px-3 space-y-1 overflow-visible">
          <p className={`text-[10px] font-black uppercase tracking-[0.4em] text-white/40 px-3 mb-4 mt-2 hidden ${collapsed ? 'lg:hidden' : 'lg:block'}`}>
            Navigation
          </p>
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative group/item flex items-center justify-center lg:justify-start lg:px-4 py-3 w-10 h-10 lg:w-auto lg:h-auto rounded-lg text-sm font-bold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-500/5'
                    : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] lg:w-1 h-2/3 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] rounded-r-md" />
                  )}
                  <item.icon className="h-5 w-5 shrink-0" />
                  <span className={`ml-3 hidden ${collapsed ? 'lg:hidden' : 'lg:block'}`}>
                    {item.label}
                  </span>

                  {/* Tooltip for thin sidebar */}
                  <div className={`absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1.5 bg-[#12121a] text-white text-xs font-semibold rounded-md border border-white/10 opacity-0 group-hover/item:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap block ${collapsed ? 'lg:block' : 'lg:hidden'}`}>
                    {item.label}
                  </div>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-white/5 flex justify-center lg:justify-stretch">
          <button
            onClick={handleLogout}
            className="group/logout relative flex items-center justify-center lg:justify-start w-10 h-10 lg:w-full lg:px-3 lg:py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 cursor-pointer"
          >
            <HiLogout className="h-5 w-5 shrink-0" />
            <span className={`ml-3 hidden ${collapsed ? 'lg:hidden' : 'lg:block'}`}>
              Log Out
            </span>
            <div className={`absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1.5 bg-[#12121a] text-red-400 border border-red-500/20 text-xs font-semibold rounded-md opacity-0 group-hover/logout:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap block ${collapsed ? 'lg:block' : 'lg:hidden'}`}>
              Log Out
            </div>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-[56px] bg-[#0d0d1a] border-t border-white/10 z-[100] flex items-center justify-around px-2 pb-safe">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${
                isActive ? 'text-cyan-400' : 'text-gray-500 hover:text-gray-300'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[9px] font-bold tracking-widest uppercase">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

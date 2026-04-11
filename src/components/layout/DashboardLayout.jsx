import { useState, useRef, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (scrollHeight - scrollTop - clientHeight <= 2) {
      setIsAtBottom(true);
    } else {
      setIsAtBottom(false);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [children]);

  return (
    <div className="flex h-[100vh] w-full bg-[#0a0a0f] relative overflow-hidden text-white z-0">
      
      {/* Sidebar: Fixed height */}
      <Sidebar collapsed={collapsed} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-500 z-10 relative h-full overflow-hidden">
        <Header onToggleSidebar={() => setCollapsed(!collapsed)} />
        
        {/* Scrollable Container */}
        <main 
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 h-full overflow-y-auto custom-scrollbar px-[32px] pt-[28px] max-sm:pb-[104px] pb-[48px] relative"
        >
          <div className="max-w-7xl mx-auto w-full animate-fade-in">
            {children}
          </div>
        </main>

        {/* Fade Overlay */}
        <div 
          className={`absolute bottom-0 left-0 right-0 h-12 pointer-events-none transition-opacity duration-300 z-20 ${
            isAtBottom ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ background: 'linear-gradient(to bottom, transparent, #0A0A0F)' }}
        />
      </div>
    </div>
  );
}

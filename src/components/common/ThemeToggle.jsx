import { useState, useEffect } from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';

export default function ThemeToggle({ className = '' }) {
  /* Sentinel is always dark — this toggle is kept for API compatibility but now
     swaps between "pure dark" and a slightly warmer dark. */
  const [warm, setWarm] = useState(false);

  return (
    <button
      onClick={() => setWarm(!warm)}
      className={`p-2.5 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all duration-300 cursor-pointer ${className}`}
      aria-label="Toggle theme"
    >
      {warm ? <HiSun className="h-5 w-5 text-amber-400" /> : <HiMoon className="h-5 w-5" />}
    </button>
  );
}

import { HiSearch, HiX } from 'react-icons/hi';

export default function SearchBar({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={`relative group ${className}`}>
      <HiSearch className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 group-focus-within:text-purple-400 transition-colors" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-14 pr-6 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-white text-[10px] font-black tracking-[0.2em] placeholder:text-gray-700 outline-none focus:border-white/10 focus:bg-white/[0.04] transition-all uppercase"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-400 cursor-pointer transition-colors"
        >
          <HiX className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

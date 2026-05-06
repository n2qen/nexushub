import { Gamepad2 } from 'lucide-react';

export default function Navbar({ onHome }: { onHome?: () => void }) {
  return (
    <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 shrink-0 z-50">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={onHome}
      >
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20 group-hover:rotate-6 transition-transform">
          <Gamepad2 className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white">
          UNBLOCKED<span className="text-indigo-400">.HUB</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="h-8 w-px bg-slate-800 hidden md:block"></div>
        <div className="text-[10px] text-slate-500 font-mono hidden md:block tracking-widest uppercase">
          Portal Authorized
        </div>
      </div>
    </header>
  );
}

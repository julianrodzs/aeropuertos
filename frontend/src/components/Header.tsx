import React from 'react';
import { User, Bell, Activity } from 'lucide-react';

interface HeaderProps {
  title: string;
  usuario: string;
}

export const Header: React.FC<HeaderProps> = ({ title, usuario }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between ml-64 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-slate-800">{title}</h2>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
          Sistema Operativo
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
          <Activity className="w-3.5 h-3.5 text-blue-600" />
          <span>Kestrel / .NET 8 Minimal API</span>
        </div>

        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-slate-200"></div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#0B192C] text-[#FFD700] flex items-center justify-center font-bold text-xs shadow-sm">
            {usuario.charAt(0)}
          </div>
          <div className="text-left hidden md:block">
            <p className="text-xs font-semibold text-slate-800">{usuario}</p>
            <p className="text-[10px] text-slate-400">Operador Senior RECOPE</p>
          </div>
        </div>
      </div>
    </header>
  );
};

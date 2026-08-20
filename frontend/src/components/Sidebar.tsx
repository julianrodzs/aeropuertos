import React from 'react';
import { LayoutDashboard, Database, ShieldAlert, Users, Cpu, LogOut } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab, onLogout }) => {
  const menuItems = [
    { id: 'catalogos', label: 'Mantenimiento Catálogos', icon: Database },
    { id: 'auditoria', label: 'Centro de Auditoría', icon: ShieldAlert },
    { id: 'turnos', label: 'Gestión Turnos y Equipos', icon: Users },
    { id: 'sap', label: 'Integración SAP', icon: Cpu },
  ];

  return (
    <aside className="w-64 bg-[#0B192C] text-white flex flex-col h-screen fixed left-0 top-0 border-r border-slate-800 z-20">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded bg-[#FFD700] text-[#0B192C] font-bold flex items-center justify-center text-lg shadow-md">
          R
        </div>
        <div>
          <h1 className="font-bold text-base tracking-wide text-white">Despacho RECOPE</h1>
          <p className="text-xs text-slate-400">Portal Operativo v1.0</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Módulos Principales
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#FFD700] text-[#0B192C] font-semibold shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#0B192C]' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer User & Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

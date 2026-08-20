import React, { useState } from 'react';
import { Lock, User, ShieldCheck } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (usuario: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [usuario, setUsuario] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (usuario && password) {
        onLoginSuccess(usuario === 'admin' ? 'Administrador RECOPE' : usuario);
      } else {
        setError('Por favor complete todos los campos');
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#0B192C] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-[#0B192C] to-slate-950 pointer-events-none"></div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-700/50 z-10">
        {/* Header Branding */}
        <div className="bg-[#0B192C] p-6 text-center border-b border-slate-800 relative">
          <div className="w-12 h-12 bg-[#FFD700] text-[#0B192C] font-black rounded-lg mx-auto flex items-center justify-center text-2xl shadow-lg mb-3">
            R
          </div>
          <h1 className="text-xl font-bold text-white tracking-wide">Despacho RECOPE</h1>
          <p className="text-xs text-slate-400 mt-1">Portal Operativo de Control y Despacho</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-xs font-medium border border-red-200">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase">
              Usuario Corporativo
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B192C] focus:border-transparent outline-none transition-all"
                placeholder="ej. operador1"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B192C] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#FFD700] hover:bg-amber-400 text-[#0B192C] font-bold text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2 mt-2"
          >
            {loading ? 'Iniciando Sesión...' : 'Iniciar Sesión Operativa'}
          </button>
        </form>

        {/* Footer info */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Sistema protegido bajo normativa de ciberseguridad RECOPE
          </p>
        </div>
      </div>
    </div>
  );
};

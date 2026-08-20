import React, { useEffect, useState } from 'react';
import { fetchAuditoriaKpis, fetchAuditoriaLogs } from '../api';
import { AuditoriaKpi, AuditoriaLog } from '../types';
import { Activity, AlertTriangle, Clock, RefreshCw, FileText } from 'lucide-react';

export const AuditoriaPage: React.FC = () => {
  const [kpi, setKpi] = useState<AuditoriaKpi | null>(null);
  const [logs, setLogs] = useState<AuditoriaLog[]>([]);

  useEffect(() => {
    fetchAuditoriaKpis().then(setKpi);
    fetchAuditoriaLogs().then(setLogs);
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-700 rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Eventos del Sistema</p>
            <p className="text-xl font-extrabold text-slate-800">{kpi?.totalEventosHoy.toLocaleString() || '14,208'}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Errores Detectados</p>
            <p className="text-xl font-extrabold text-amber-600">{kpi?.erroresCriticos ?? 3}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Latencia Promedio</p>
            <p className="text-xl font-extrabold text-slate-800">{kpi?.tiempoPromedioMs || 42.5} ms</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-700 rounded-lg">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Último Respaldo</p>
            <p className="text-xs font-bold text-slate-800">{kpi?.ultimoRespaldo || 'Hoy, 04:30 AM'}</p>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" />
            Registro de Auditoría y Eventos Recientes
          </h4>
          <span className="text-[11px] text-slate-400">Actualizado en tiempo real</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-200">
                <th className="px-4 py-3">ID Log</th>
                <th className="px-4 py-3">Fecha / Hora</th>
                <th className="px-4 py-3">Usuario</th>
                <th className="px-4 py-3">Módulo</th>
                <th className="px-4 py-3">Acción Realizada</th>
                <th className="px-4 py-3">Nivel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-slate-400">#{log.id}</td>
                  <td className="px-4 py-3 text-slate-500">{log.fechaHora}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{log.usuario}</td>
                  <td className="px-4 py-3 text-slate-600">{log.modulo}</td>
                  <td className="px-4 py-3">{log.accion}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.nivel === 'Exitoso' ? 'bg-emerald-100 text-emerald-800' :
                      log.nivel === 'Warning' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {log.nivel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

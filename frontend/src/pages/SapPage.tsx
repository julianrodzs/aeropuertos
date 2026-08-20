import React, { useEffect, useState } from 'react';
import { fetchSapStatus, fetchSapEndpoints } from '../api';
import { SapStatus, SapEndpoint } from '../types';
import { Cpu, CheckCircle2, Server, Wifi, Play } from 'lucide-react';

export const SapPage: React.FC = () => {
  const [status, setStatus] = useState<SapStatus | null>(null);
  const [endpoints, setEndpoints] = useState<SapEndpoint[]>([]);

  useEffect(() => {
    fetchSapStatus().then(setStatus);
    fetchSapEndpoints().then(setEndpoints);
  }, []);

  return (
    <div className="space-y-6">
      {/* Banner de Estado SAP */}
      <div className="bg-[#0B192C] text-white p-6 rounded-xl border border-slate-800 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#FFD700] text-[#0B192C] flex items-center justify-center font-bold text-xl shadow-lg">
            SAP
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Integración SAP ERP / S4HANA</h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Wifi className="w-3 h-3 animate-pulse" />
                CONEXIÓN {status?.estadoConexion || 'ACTIVA'}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">Sincronización OData, RFC y BAPIs en tiempo real con RECOPE ERP</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-center border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6">
          <div>
            <p className="text-[10px] text-slate-400 uppercase">APIs Activas</p>
            <p className="text-lg font-extrabold text-[#FFD700]">{status?.apisActivas || 8}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase">Transacciones Hoy</p>
            <p className="text-lg font-extrabold text-white">{status?.totalLlamadasHoy.toLocaleString() || '5,214'}</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase">Errores 24h</p>
            <p className="text-lg font-extrabold text-emerald-400">{status?.errores24h ?? 0}</p>
          </div>
        </div>
      </div>

      {/* Monitor de Endpoints */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-600" />
            Monitor de Endpoints y Servicios SAP Integrados
          </h4>

          <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded border border-slate-300 flex items-center gap-1">
            <Play className="w-3 h-3 text-emerald-600" /> Probar Todos
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-200">
                <th className="px-4 py-3">ID Endpoint</th>
                <th className="px-4 py-3">Nombre del Servicio SAP</th>
                <th className="px-4 py-3">Protocolo</th>
                <th className="px-4 py-3">Última Sincronización</th>
                <th className="px-4 py-3">Latencia</th>
                <th className="px-4 py-3">Registros</th>
                <th className="px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {endpoints.map((ep) => (
                <tr key={ep.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-slate-400">{ep.id}</td>
                  <td className="px-4 py-3 font-semibold text-[#0B192C]">{ep.nombre}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {ep.tipo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{ep.ultimaEjecucion}</td>
                  <td className="px-4 py-3 font-mono">{ep.latenciaMs} ms</td>
                  <td className="px-4 py-3 font-semibold">{ep.registrosProcesados} reg</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {ep.estado}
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

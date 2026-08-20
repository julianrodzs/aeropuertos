import React, { useEffect, useState } from 'react';
import { fetchTurnos, fetchPersonal } from '../api';
import { Turno, Personal } from '../types';
import { Users, Clock, UserCheck, Shield } from 'lucide-react';

export const TurnosPage: React.FC = () => {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [personal, setPersonal] = useState<Personal[]>([]);

  useEffect(() => {
    fetchTurnos().then(setTurnos);
    fetchPersonal().then(setPersonal);
  }, []);

  return (
    <div className="space-y-6">
      {/* Turnos Operativos Header Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {turnos.map((t) => (
          <div key={t.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-[#0B192C] transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#0B192C] text-[#FFD700]">
                {t.id}
              </span>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {t.estadoOperativo}
              </span>
            </div>

            <h4 className="font-bold text-slate-800 text-sm">{t.nombreTurno}</h4>
            
            <div className="mt-3 space-y-1.5 text-xs text-slate-500">
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Horario: {t.horario}</span>
              </p>
              <p className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>Líder de Turno: <strong className="text-slate-700">{t.liderCargo}</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>Personal Asignado: <strong>{t.totalPersonal} Operadores</strong></span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Matriz de Personal */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-600" />
            Matriz de Personal Disponible y Asignaciones
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-200">
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Rol Operativo</th>
                <th className="px-4 py-3">Turno Actual</th>
                <th className="px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {personal.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-800">{p.nombre}</td>
                  <td className="px-4 py-3 text-slate-600">{p.rol}</td>
                  <td className="px-4 py-3 text-slate-500">{p.turnoAsignado}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.estado === 'Disponible' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {p.estado}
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

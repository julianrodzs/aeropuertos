import React, { useEffect, useState } from 'react';
import { fetchProductos } from '../api';
import { Producto } from '../types';
import { Search, Plus, Filter, Edit2, Trash2, CheckCircle2 } from 'lucide-react';

export const CatalogosPage: React.FC = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filtro, setFiltro] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductos().then((data) => {
      setProductos(data);
      setLoading(false);
    });
  }, []);

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    p.codigo.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Gestión de Catálogos</h3>
          <p className="text-xs text-slate-500">Administra los catálogos de combustibles operativos y parámetros</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar producto o código..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B192C]"
            />
          </div>

          <button className="px-3 py-1.5 bg-[#0B192C] text-white font-medium text-xs rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5 shadow-sm">
            <Plus className="w-3.5 h-3.5 text-[#FFD700]" />
            Nuevo Producto
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Productos Registrados ({productosFiltrados.length})
          </span>
          <button className="text-xs text-slate-500 flex items-center gap-1 hover:text-slate-700">
            <Filter className="w-3 h-3" /> Filtrar por categoría
          </button>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Cargando catálogos desde Minimal API...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-200">
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Nombre del Producto</th>
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Densidad (g/cm³)</th>
                  <th className="px-4 py-3">Unidad</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {productosFiltrados.map((p) => (
                  <tr key={p.codigo} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#0B192C]">{p.codigo}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{p.nombre}</td>
                    <td className="px-4 py-3 text-slate-500">{p.categoria}</td>
                    <td className="px-4 py-3 font-mono">{p.densidad.toFixed(3)}</td>
                    <td className="px-4 py-3">{p.unidad}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        p.estado === 'Activo' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        <CheckCircle2 className="w-3 h-3" />
                        {p.estado}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button className="p-1 text-slate-400 hover:text-blue-600 rounded">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1 text-slate-400 hover:text-red-600 rounded">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

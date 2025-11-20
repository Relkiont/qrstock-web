import React from 'react';
import { MEDICAMENTOS } from '../constants';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export const StockView: React.FC = () => {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Base de Datos Local</h2>
        <p className="text-slate-500">medicamentos.json</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="py-3 px-4 text-sm font-semibold text-slate-600">ID</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600">Nombre</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600 text-center">Stock</th>
              <th className="py-3 px-4 text-sm font-semibold text-slate-600">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MEDICAMENTOS.map((med) => (
              <tr key={med.id} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-mono text-sm text-slate-500">#{med.id}</td>
                <td className="py-3 px-4 font-medium text-slate-900">{med.nombre}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    med.stock > 20 
                      ? 'bg-green-100 text-green-800' 
                      : med.stock > 0 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-red-100 text-red-800'
                  }`}>
                    {med.stock} uds
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    {med.en_venta ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-slate-700">En Venta</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-slate-700">No Disponible</span>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-bold text-blue-600">{MEDICAMENTOS.length}</span>
          <span className="text-sm text-blue-800 font-medium">Total Productos</span>
        </div>
        <div className="p-4 bg-green-50 rounded-lg border border-green-100 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-bold text-green-600">
            {MEDICAMENTOS.filter(m => m.en_venta).length}
          </span>
          <span className="text-sm text-green-800 font-medium">Activos</span>
        </div>
        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-bold text-orange-600">
            {MEDICAMENTOS.reduce((acc, curr) => acc + curr.stock, 0)}
          </span>
          <span className="text-sm text-orange-800 font-medium">Stock Total</span>
        </div>
      </div>
    </div>
  );
};
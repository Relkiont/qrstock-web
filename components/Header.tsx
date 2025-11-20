import React from 'react';
import { Box } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">QrStock</h1>
            <p className="text-xs text-slate-500 font-medium">Gestión Farmacéutica Universitaria</p>
          </div>
        </div>
        <div className="text-sm text-slate-500">
          v1.0.0
        </div>
      </div>
    </header>
  );
};
import React, { useState } from 'react';
import { Package, QrCode, Scan, Info } from 'lucide-react';
import { StockView } from './components/StockView';
import { GeneratorView } from './components/GeneratorView';
import { ScannerView } from './components/ScannerView';
import { Header } from './components/Header';

enum Tab {
  STOCK = 'STOCK',
  GENERATE = 'GENERATE',
  SCAN = 'SCAN'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.STOCK);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8 flex flex-wrap gap-4 border-b border-slate-200 pb-4 justify-center sm:justify-start">
          <button
            onClick={() => setActiveTab(Tab.STOCK)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === Tab.STOCK
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            Inventario
          </button>
          <button
            onClick={() => setActiveTab(Tab.GENERATE)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === Tab.GENERATE
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Generar QRs
          </button>
          <button
            onClick={() => setActiveTab(Tab.SCAN)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === Tab.SCAN
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Scan className="w-4 h-4" />
            Escanear Archivo
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[400px]">
          {activeTab === Tab.STOCK && <StockView />}
          {activeTab === Tab.GENERATE && <GeneratorView />}
          {activeTab === Tab.SCAN && <ScannerView />}
        </div>

        <div className="mt-8 p-4 bg-blue-50 text-blue-800 rounded-lg flex items-start gap-3 text-sm border border-blue-100">
          <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold mb-1">Nota del Proyecto</h4>
            <p>
              Esta aplicación es una implementación web (React/TypeScript) del proyecto universitario "QrStock". 
              Cumple con los requisitos funcionales originales: base de datos local, generación de QRs, 
              escaneo desde archivo de imagen y generación de reportes PDF.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
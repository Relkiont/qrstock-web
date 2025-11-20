import React, { useState, useRef } from 'react';
import { MEDICAMENTOS } from '../constants';
import { ScanResult, Medicamento } from '../types';
import { readQRFromImage } from '../utils/qrHelper';
import { generatePDF } from '../utils/pdfHelper';
import { Upload, FileText, RefreshCw, Check, AlertOctagon, Loader2 } from 'lucide-react';

export const ScannerView: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = async (file: File) => {
    setIsScanning(true);
    setResult(null);

    try {
      // Simulate a slight delay for "processing" feel
      await new Promise(r => setTimeout(r, 800));
      
      const qrData = await readQRFromImage(file);
      
      if (!qrData) {
        setResult({
            found: false,
            data: null,
            rawId: null,
            error: "No se detectó ningún código QR válido en la imagen."
        });
        return;
      }

      const med = MEDICAMENTOS.find(m => m.id === qrData);
      
      if (med) {
        setResult({
            found: true,
            data: med,
            rawId: qrData
        });
      } else {
        setResult({
            found: false,
            data: null,
            rawId: qrData,
            error: `El ID "${qrData}" no existe en la base de datos.`
        });
      }

    } catch (e) {
      setResult({
        found: false,
        data: null,
        rawId: null,
        error: "Error al procesar el archivo de imagen."
      });
    } finally {
      setIsScanning(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleScan(e.target.files[0]);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleScan(e.dataTransfer.files[0]);
    }
  };

  const handleGeneratePDF = () => {
    if (result && result.data) {
        generatePDF(result.data);
    }
  };

  const reset = () => {
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-2xl mx-auto">
       <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Escáner de Archivos QR</h2>
        <p className="text-slate-500">Sube una imagen QR para consultar el stock</p>
      </div>

      {!result && (
        <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            className={`
                border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer
                ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}
            `}
            onClick={() => fileInputRef.current?.click()}
        >
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={onFileChange}
            />
            
            {isScanning ? (
                <div className="flex flex-col items-center py-8">
                    <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                    <p className="text-slate-600 font-medium">Analizando imagen...</p>
                </div>
            ) : (
                <div className="py-8">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Upload className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-medium text-slate-700 mb-2">Haz clic para subir o arrastra aquí</p>
                    <p className="text-sm text-slate-400">Soporta PNG, JPG, JPEG</p>
                </div>
            )}
        </div>
      )}

      {result && (
        <div className="animate-fade-in">
            {result.found && result.data ? (
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-green-600 px-6 py-4 flex items-center gap-3 text-white">
                        <Check className="w-6 h-6" />
                        <h3 className="font-bold text-lg">Medicamento Encontrado</h3>
                    </div>
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <p className="text-sm text-slate-500 uppercase tracking-wider font-bold mb-1">Medicamento</p>
                                <h2 className="text-3xl font-bold text-slate-800">{result.data.nombre}</h2>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-slate-500 uppercase tracking-wider font-bold mb-1">ID</p>
                                <span className="font-mono text-xl bg-slate-100 px-3 py-1 rounded text-slate-700">#{result.data.id}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                <p className="text-sm text-slate-500 mb-1">Stock Actual</p>
                                <p className={`text-2xl font-bold ${result.data.stock > 0 ? 'text-slate-800' : 'text-red-600'}`}>
                                    {result.data.stock} <span className="text-sm font-normal text-slate-500">unidades</span>
                                </p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                <p className="text-sm text-slate-500 mb-1">Estado</p>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium ${
                                    result.data.en_venta ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                    {result.data.en_venta ? 'En Venta' : 'No Disponible'}
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button 
                                onClick={handleGeneratePDF}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                            >
                                <FileText className="w-5 h-5" />
                                Generar Informe PDF
                            </button>
                            <button 
                                onClick={reset}
                                className="px-4 py-3 border border-slate-300 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors"
                            >
                                <RefreshCw className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white border border-red-200 rounded-xl overflow-hidden shadow-lg">
                    <div className="bg-red-600 px-6 py-4 flex items-center gap-3 text-white">
                        <AlertOctagon className="w-6 h-6" />
                        <h3 className="font-bold text-lg">Error de Identificación</h3>
                    </div>
                    <div className="p-6 text-center">
                         <p className="text-slate-800 text-lg mb-2">{result.error}</p>
                         {result.rawId && (
                             <p className="text-slate-500 text-sm font-mono bg-slate-100 inline-block px-2 py-1 rounded mb-6">
                                 ID Leído: {result.rawId}
                             </p>
                         )}
                         <button 
                            onClick={reset}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-lg font-medium transition-colors mt-4"
                        >
                            Intentar de nuevo
                        </button>
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};
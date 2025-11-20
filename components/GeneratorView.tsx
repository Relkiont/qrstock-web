import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { MEDICAMENTOS } from '../constants';
import { Download } from 'lucide-react';

export const GeneratorView: React.FC = () => {
  const downloadQR = (id: string, nombre: string) => {
    const canvas = document.getElementById(`qr-canvas-${id}`) as HTMLCanvasElement;
    if (canvas) {
      const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `qrcodes/${id}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Generador de QRs</h2>
        <p className="text-slate-500">Genera y descarga los códigos para la carpeta <code>qrcodes/</code></p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {MEDICAMENTOS.map((med) => (
          <div key={med.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center hover:shadow-lg transition-shadow">
            <div className="mb-4 bg-white p-2 rounded-lg border border-slate-100 shadow-inner">
              <QRCodeCanvas
                id={`qr-canvas-${med.id}`}
                value={med.id}
                size={150}
                level={"H"}
                includeMargin={true}
              />
            </div>
            
            <h3 className="font-bold text-lg text-slate-800 mb-1">{med.nombre}</h3>
            <p className="text-sm text-slate-500 mb-4 font-mono">ID: {med.id}</p>

            <button
              onClick={() => downloadQR(med.id, med.nombre)}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              Descargar PNG
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
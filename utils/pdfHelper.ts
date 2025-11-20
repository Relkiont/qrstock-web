import { jsPDF } from 'jspdf';
import { Medicamento } from '../types';

export const generatePDF = (med: Medicamento) => {
  const doc = new jsPDF();
  const fecha = new Date().toLocaleString();

  // Header Bar
  doc.setFillColor(41, 128, 185); // Blue
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("Informe de Producto", 20, 25);
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("QrStock System", 20, 32);

  // Content
  doc.setTextColor(44, 62, 80);
  
  let y = 60;
  
  // Title
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(med.nombre, 20, y);
  
  y += 10;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, y, 190, y);
  y += 20;

  // Data Grid
  doc.setFontSize(12);
  
  const labels = [
    "ID de Producto:",
    "Stock Disponible:",
    "Estado de Venta:",
    "Fecha de Informe:"
  ];
  
  const values = [
    med.id,
    med.stock.toString() + " unidades",
    med.en_venta ? "EN VENTA" : "NO DISPONIBLE",
    fecha
  ];

  labels.forEach((label, index) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y + (index * 15));
    
    doc.setFont("helvetica", "normal");
    if (index === 2) {
        doc.setTextColor(med.en_venta ? 39 : 192, med.en_venta ? 174 : 57, med.en_venta ? 96 : 43); // Green or Red
    } else {
        doc.setTextColor(44, 62, 80);
    }
    doc.text(values[index], 80, y + (index * 15));
  });

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(150, 150, 150);
  doc.text("Documento generado automáticamente por QrStock Web", 20, 280);

  doc.save(`informe_qrstock_${med.id}.pdf`);
};
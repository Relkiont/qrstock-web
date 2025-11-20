export interface Medicamento {
  id: string;
  nombre: string;
  stock: number;
  en_venta: boolean;
}

export interface ScanResult {
  found: boolean;
  data: Medicamento | null;
  rawId: string | null;
  error?: string;
}
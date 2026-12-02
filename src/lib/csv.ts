/** Descarga una tabla como CSV (abre en Excel). Solo web. */
export function descargarCSV(nombre: string, encabezados: string[], filas: (string | number)[][]) {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const texto = [encabezados, ...filas].map((f) => f.map(esc).join(',')).join('\r\n');
  // BOM para que Excel respete los acentos.
  const blob = new Blob(['﻿' + texto], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nombre;
  a.click();
  URL.revokeObjectURL(a.href);
}

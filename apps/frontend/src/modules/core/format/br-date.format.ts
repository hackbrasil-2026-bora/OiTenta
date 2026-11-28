// Data digitada no formato brasileiro (dd/mm/aaaa). O <input type="date"> segue o idioma do
// navegador e aparece como mm/dd/aaaa em navegadores em inglês; por isso o prazo usa este campo.
const pad = (n: number) => String(n).padStart(2, "0");

/** "2026-11-24" → "24/11/2026"; "" → "". */
export function isoToBrDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}

/** Mantém só os dígitos (até 8) e põe as barras: "2411" → "24/11". */
export function maskBrDate(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join("/");
}

/** "24/11/2026" → "2026-11-24"; "" → "" (sem prazo); incompleta ou inexistente → null. */
export function brDateToIso(br: string): string | null {
  if (!br) return "";
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(br);
  if (!m) return null;
  const [day, month, year] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return `${year}-${pad(month)}-${pad(day)}`;
}

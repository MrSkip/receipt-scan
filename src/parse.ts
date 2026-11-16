export interface Receipt {
  merchant: string;
  date: string;
  total: number;
}

const TOTAL = /(?:total|summe)\s*:?\s*(\d+[.,]\d{2})/i;
const DATE = /(\d{2})\.(\d{2})\.(\d{4})/;

export function parseReceipt(text: string): Receipt | null {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const total = text.match(TOTAL);
  const date = text.match(DATE);
  if (!total || !date || lines.length === 0) return null;
  return {
    merchant: lines[0],
    date: `${date[3]}-${date[2]}-${date[1]}`,
    total: Number(total[1].replace(",", ".")),
  };
}

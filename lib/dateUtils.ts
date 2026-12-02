const MONTHS: Record<string, number> = {
  enero: 0,
  ene: 0,
  jan: 0,
  febrero: 1,
  feb: 1,
  marzo: 2,
  mar: 2,
  abril: 3,
  abr: 3,
  apr: 3,
  mayo: 4,
  may: 4,
  junio: 5,
  jun: 5,
  julio: 6,
  jul: 6,
  agosto: 7,
  ago: 7,
  aug: 7,
  septiembre: 8,
  setiembre: 8,
  sep: 8,
  octubre: 9,
  oct: 9,
  noviembre: 10,
  nov: 10,
  diciembre: 11,
  dic: 11,
  dec: 11,
};

function extractDateParts(dateString: string): { year: number; month: number; day: number } | null {
  if (!dateString) return null;

  const trimmed = dateString.trim();
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return {
      year: parseInt(isoMatch[1], 10),
      month: parseInt(isoMatch[2], 10) - 1,
      day: parseInt(isoMatch[3], 10),
    };
  }

  const cleanStr = trimmed
    .toLowerCase()
    .replace(/,/g, ' ')
    .replace(/\bde\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const parts = cleanStr.split(' ');
  if (parts.length >= 3) {
    const day = parseInt(parts[0], 10);
    const monthStr = parts[1];
    const year = parseInt(parts[2], 10);

    if (!isNaN(day) && !isNaN(year) && year > 1990) {
      let month = -1;
      for (const [key, val] of Object.entries(MONTHS)) {
        if (monthStr === key || monthStr.startsWith(key)) {
          month = val;
          break;
        }
      }
      if (month >= 0) {
        return { year, month, day };
      }
    }
  }

  const fallback = new Date(trimmed);
  if (!isNaN(fallback.getTime())) {
    return {
      year: fallback.getUTCFullYear(),
      month: fallback.getUTCMonth(),
      day: fallback.getUTCDate(),
    };
  }

  return null;
}

export function parseSpanishDate(dateString: string): number {
  const parts = extractDateParts(dateString);
  if (!parts) return 0;
  return Date.UTC(parts.year, parts.month, parts.day, 12, 0, 0);
}

export function parseSpanishDateToISO(dateString: string): string {
  const parts = extractDateParts(dateString);
  if (!parts) return '2026-01-15T12:00:00.000Z';
  return new Date(Date.UTC(parts.year, parts.month, parts.day, 12, 0, 0)).toISOString();
}

export function parseSpanishDateToYYYYMMDD(dateString: string): string {
  const parts = extractDateParts(dateString);
  if (!parts) return '';
  const mm = String(parts.month + 1).padStart(2, '0');
  const dd = String(parts.day).padStart(2, '0');
  return `${parts.year}-${mm}-${dd}`;
}

import centersData from "./centers.json";

export type Center = {
  slNo: number;
  city: string;
  address: string;
  coordinatorName: string;
  coordinatorMobile: string;
  coordinatorEmail: string;
  region: string;
};

type RawCenter = Omit<Center, "coordinatorMobile" | "region"> & {
  coordinatorMobile: string | number;
};

// The `city` field is a messy "LOCALITY DISTRICT" compound string (e.g.
// "MYLAPORE Chennai"), inconsistent in case and punctuation. The district —
// its last word — is the coarser grouping filters should use, so 8 Chennai
// localities collapse into one "Chennai" tag instead of 8 near-duplicates.
function deriveRegion(city: string): string {
  const cleaned = city.replace(/[/,.]/g, " ").replace(/\s+/g, " ").trim();
  const words = cleaned.split(" ");
  const last = words[words.length - 1];
  return last.charAt(0).toUpperCase() + last.slice(1).toLowerCase();
}

export const centers: Center[] = (centersData as RawCenter[]).map((c) => ({
  ...c,
  coordinatorMobile: String(c.coordinatorMobile),
  region: deriveRegion(c.city),
}));

export function getRegionCounts(cs: Center[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const c of cs) {
    counts[c.region] = (counts[c.region] ?? 0) + 1;
  }
  return counts;
}

export function getDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

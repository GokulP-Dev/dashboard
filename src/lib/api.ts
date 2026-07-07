import type { SalesRecord, Year } from "@/types/sales";

interface SalesApiResponse {
  year: Year | "all";
  count: number;
  records: SalesRecord[];
  source: string;
  generatedAt: string;
}

/**
 * Fetches sales records for a given year from the /api/sales route.
 * Used by the dashboard when the user switches the data source toggle
 * from "Mock data" to "Live API".
 */
export async function fetchSalesByYear(year: Year): Promise<SalesRecord[]> {
  const res = await fetch(`/api/sales?year=${year}`, { cache: "no-store" });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Request failed with status ${res.status}`);
  }

  const data: SalesApiResponse = await res.json();
  return data.records;
}

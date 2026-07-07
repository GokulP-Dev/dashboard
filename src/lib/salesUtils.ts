import type { CategoryTotal, MonthlyTotal, SalesRecord, Year } from "@/types/sales";

const MONTH_ORDER = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function getYears(records: SalesRecord[]): Year[] {
  return Array.from(new Set(records.map((r) => r.year))).sort() as Year[];
}

export function filterByYear(records: SalesRecord[], year: Year): SalesRecord[] {
  return records.filter((r) => r.year === year);
}

/** Aggregate a year's records into 12 monthly totals, sorted Jan -> Dec. */
export function toMonthlyTotals(records: SalesRecord[]): MonthlyTotal[] {
  const totals = new Map<string, number>();
  for (const r of records) {
    totals.set(r.month, (totals.get(r.month) ?? 0) + r.sales);
  }
  return MONTH_ORDER.map((month, monthIndex) => ({
    month,
    monthIndex,
    total: Math.round(totals.get(month) ?? 0),
  }));
}

/** Aggregate a year's records into per-category totals (for pie charts). */
export function toCategoryTotals(records: SalesRecord[]): CategoryTotal[] {
  const totals = new Map<string, number>();
  for (const r of records) {
    totals.set(r.category, (totals.get(r.category) ?? 0) + r.sales);
  }
  return Array.from(totals.entries())
    .map(([category, total]) => ({
      category: category as CategoryTotal["category"],
      total: Math.round(total),
    }))
    .sort((a, b) => b.total - a.total);
}

export function sumSales(records: SalesRecord[]): number {
  return Math.round(records.reduce((acc, r) => acc + r.sales, 0));
}

export function averageMonthlySales(records: SalesRecord[]): number {
  const monthly = toMonthlyTotals(records);
  const withSales = monthly.filter((m) => m.total > 0);
  if (withSales.length === 0) return 0;
  return Math.round(sumSalesOfMonthly(withSales) / withSales.length);
}

function sumSalesOfMonthly(monthly: MonthlyTotal[]): number {
  return monthly.reduce((acc, m) => acc + m.total, 0);
}

export function bestMonth(records: SalesRecord[]): MonthlyTotal | null {
  const monthly = toMonthlyTotals(records);
  if (monthly.length === 0) return null;
  return monthly.reduce((best, m) => (m.total > best.total ? m : best), monthly[0]);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

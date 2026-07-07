import type { Category, SalesRecord, Year } from "@/types/sales";

/**
 * Mock data notice
 * ------------------------------------------------------------------
 * This dataset is synthetically generated so the project runs fully
 * offline and reproducibly. It is modeled on the shape and scale of
 * public retail-sales datasets on Kaggle (e.g. "Superstore Sales" /
 * "Retail Sales" style datasets): a monthly Order Date, a product
 * Category, a Region and a Sales amount.
 *
 * To use a real Kaggle dataset instead:
 *  1. Download a CSV such as kaggle.com/datasets/rohitsahoo/sales-forecasting
 *  2. Drop it in /data/sales.csv
 *  3. Parse it in this file (e.g. with `csv-parse`) and map each row to
 *     the SalesRecord shape below, or serve it from the API route in
 *     src/app/api/sales/route.ts.
 * ------------------------------------------------------------------
 */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const CATEGORIES: Category[] = ["Electronics", "Furniture", "Clothing", "Groceries"];
const REGIONS: SalesRecord["region"][] = ["North", "South", "East", "West"];
const YEARS: Year[] = [2022, 2023, 2024];

// simple deterministic pseudo-random generator (mulberry32) so the
// mock dataset is stable across builds and server/client renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20240607);

const CATEGORY_BASE: Record<Category, number> = {
  Electronics: 42000,
  Furniture: 24000,
  Clothing: 18000,
  Groceries: 30000,
};

// year-over-year growth factor, applied on top of category base
const YEAR_GROWTH: Record<Year, number> = {
  2022: 1,
  2023: 1.12,
  2024: 1.27,
};

// seasonal multiplier per month (index 0 = Jan), e.g. holiday bump in Nov/Dec
const SEASONALITY = [0.85, 0.82, 0.92, 0.95, 1.0, 1.02, 1.0, 0.98, 1.05, 1.1, 1.28, 1.4];

function generateSalesData(): SalesRecord[] {
  const records: SalesRecord[] = [];

  for (const year of YEARS) {
    for (const category of CATEGORIES) {
      for (let m = 0; m < 12; m++) {
        const base = CATEGORY_BASE[category] * YEAR_GROWTH[year] * SEASONALITY[m];
        const noise = 0.9 + rand() * 0.2; // +/-10% noise
        const sales = Math.round((base * noise) / REGIONS.length);

        for (const region of REGIONS) {
          const regionNoise = 0.85 + rand() * 0.3;
          const regionalSales = Math.round(sales * regionNoise);
          records.push({
            month: MONTHS[m],
            monthIndex: m,
            year,
            category,
            region,
            sales: regionalSales,
            unitsSold: Math.max(1, Math.round(regionalSales / (18 + rand() * 12))),
          });
        }
      }
    }
  }

  return records;
}

export const salesData: SalesRecord[] = generateSalesData();

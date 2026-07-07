export type Year = 2022 | 2023 | 2024;

export type Category = "Electronics" | "Furniture" | "Clothing" | "Groceries";

/** One row roughly mirrors the shape of a public retail-sales dataset on Kaggle:
 *  order month, product category, region and a sales amount in USD. */
export interface SalesRecord {
  month: string; // "Jan" ... "Dec"
  monthIndex: number; // 0-11, for sorting
  year: Year;
  category: Category;
  region: "North" | "South" | "East" | "West";
  sales: number; // USD
  unitsSold: number;
}

export interface MonthlyTotal {
  month: string;
  monthIndex: number;
  total: number;
}

export type ChartKind = "bar" | "line" | "pie";

export interface CategoryTotal {
  category: Category;
  total: number;
}

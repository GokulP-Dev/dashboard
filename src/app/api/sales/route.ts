import { NextRequest, NextResponse } from "next/server";
import { salesData } from "@/data/mockSales";
import type { Year } from "@/types/sales";

/**
 * GET /api/sales?year=2024
 *
 * Serves sales records for a given year from the server.
 *
 * This route stands in for a real external API. In the current setup it
 * reads from the local generated dataset, but because the dashboard talks
 * to it over `fetch` exactly like it would talk to any third-party
 * service, swapping the body below for a call to a real provider (or a
 * database query) is the only change needed to go from mock to live data.
 * For example, to use a real Kaggle export, replace the body with a CSV
 * read + parse step, or point `fetch` at your own backend URL.
 */
export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");
  const year = yearParam ? (Number(yearParam) as Year) : undefined;

  // simulate real network latency so loading states are visible
  await new Promise((resolve) => setTimeout(resolve, 350));

  const records = year ? salesData.filter((r) => r.year === year) : salesData;

  if (year && records.length === 0) {
    return NextResponse.json(
      { error: `No sales records found for year ${year}` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    year: year ?? "all",
    count: records.length,
    records,
    source: "internal-mock-api",
    generatedAt: new Date().toISOString(),
  });
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { ChartTypeToggle } from "@/components/molecules/ChartTypeToggle";
import { DataSourceToggle, type DataSource } from "@/components/molecules/DataSourceToggle";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { YearTabs } from "@/components/molecules/YearTabs";
import { SalesChart } from "@/components/organisms/SalesChart";
import { SalesSummaryPanel } from "@/components/organisms/SalesSummaryPanel";
import { salesData } from "@/data/mockSales";
import { fetchSalesByYear } from "@/lib/api";
import {
  averageMonthlySales,
  bestMonth,
  filterByYear,
  getYears,
  sumSales,
  toCategoryTotals,
  toMonthlyTotals,
} from "@/lib/salesUtils";
import type { ChartKind, SalesRecord, Year } from "@/types/sales";

const YEARS = getYears(salesData);
const DEFAULT_THRESHOLD = 6000;

export function SalesDashboard() {
  const [activeYear, setActiveYear] = useState<Year>(YEARS[YEARS.length - 1]);
  const [chartKind, setChartKind] = useState<ChartKind>("bar");
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);
  const [dataSource, setDataSource] = useState<DataSource>("mock");

  const [apiRecords, setApiRecords] = useState<SalesRecord[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (dataSource !== "api") return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchSalesByYear(activeYear)
      .then((records) => {
        if (!cancelled) setApiRecords(records);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [dataSource, activeYear]);

  const yearRecords = useMemo(() => {
    if (dataSource === "api") return apiRecords ?? [];
    return filterByYear(salesData, activeYear);
  }, [dataSource, apiRecords, activeYear]);

  const monthly = useMemo(() => toMonthlyTotals(yearRecords), [yearRecords]);
  const categories = useMemo(() => toCategoryTotals(yearRecords), [yearRecords]);
  const totalSales = useMemo(() => sumSales(yearRecords), [yearRecords]);
  const averageMonthly = useMemo(() => averageMonthlySales(yearRecords), [yearRecords]);
  const best = useMemo(() => bestMonth(yearRecords), [yearRecords]);
  const monthsBelowThreshold = useMemo(
    () => monthly.filter((m) => m.total < threshold).length,
    [monthly, threshold]
  );
  const maxMonthly = useMemo(
    () => Math.max(1, ...monthly.map((m) => m.total)),
    [monthly]
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <YearTabs years={YEARS} activeYear={activeYear} onChange={setActiveYear} />
        <ChartTypeToggle value={chartKind} onChange={setChartKind} />
        <DataSourceToggle value={dataSource} onChange={setDataSource} loading={loading} />
      </div>

      <div className="ledger-rule pt-4">
        <ThresholdFilter value={threshold} onChange={setThreshold} max={Math.max(maxMonthly, DEFAULT_THRESHOLD * 2)} />
      </div>

      {error ? (
        <div className="font-data text-sm text-rose border border-rose/30 bg-rose/5 rounded-sm px-3 py-2">
          Couldn&apos;t load live data: {error}
        </div>
      ) : null}

      <SalesSummaryPanel
        totalSales={totalSales}
        averageMonthly={averageMonthly}
        best={best}
        monthsBelowThreshold={monthsBelowThreshold}
      />

      <SalesChart
        monthly={monthly}
        categories={categories}
        chartKind={chartKind}
        threshold={threshold}
        year={activeYear}
      />
    </div>
  );
}

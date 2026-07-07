import { StatCard } from "@/components/molecules/StatCard";
import { formatCurrency } from "@/lib/salesUtils";
import type { MonthlyTotal } from "@/types/sales";

interface SalesSummaryPanelProps {
  totalSales: number;
  averageMonthly: number;
  best: MonthlyTotal | null;
  monthsBelowThreshold: number;
}

export function SalesSummaryPanel({
  totalSales,
  averageMonthly,
  best,
  monthsBelowThreshold,
}: SalesSummaryPanelProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <StatCard label="Total sales" value={formatCurrency(totalSales)} hint="year to date" />
      <StatCard label="Avg / month" value={formatCurrency(averageMonthly)} />
      <StatCard
        label="Best month"
        value={best ? best.month : "—"}
        hint={best ? formatCurrency(best.total) : undefined}
      />
      <StatCard
        label="Below threshold"
        value={`${monthsBelowThreshold} mo`}
        hint="out of 12 months"
      />
    </div>
  );
}

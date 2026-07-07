import type { ReactNode } from "react";
import { Badge } from "@/components/atoms/Badge";

interface DashboardTemplateProps {
  children: ReactNode;
}

export function DashboardTemplate({ children }: DashboardTemplateProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="max-w-5xl mx-auto px-6 py-8 flex items-end justify-between">
          <div>
            <span className="font-data text-xs uppercase tracking-[0.2em] text-ink-soft">
              Ledger
            </span>
            <h1 className="font-display text-3xl font-medium mt-1">Sales Dashboard</h1>
          </div>
          <Badge tone="amber">2022 – 2024</Badge>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>

      <footer className="max-w-5xl mx-auto px-6 pb-10">
        <p className="font-data text-xs text-ink-soft ledger-rule pt-4">
          Data is mock, modeled on public retail-sales datasets. Built with Next.js 15, TypeScript, Tailwind CSS and Recharts.
        </p>
      </footer>
    </div>
  );
}

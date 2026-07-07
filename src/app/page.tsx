import Link from "next/link";
import { Badge } from "@/components/atoms/Badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center px-6">
      <div className="max-w-md text-center flex flex-col items-center gap-5">
        <Badge tone="amber">Next.js 15 · TypeScript · Tailwind · Recharts</Badge>
        <h1 className="font-display text-4xl font-medium">Ledger</h1>
        <p className="font-body text-ink-soft">
          A small sales analytics dashboard built with atomic design principles:
          bar, line and pie views over 2022–2024 sales, with a custom threshold
          filter and a mock/API data-source switch.
        </p>
        <Link
          href="/dashboard"
          className="font-display text-sm px-4 py-2 rounded-sm bg-navy text-paper hover:bg-navy-soft transition-colors"
        >
          Open the dashboard →
        </Link>
      </div>
    </div>
  );
}

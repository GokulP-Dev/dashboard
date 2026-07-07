import { Card } from "@/components/atoms/Card";
import { Label } from "@/components/atoms/Label";

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
}

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-1">
      <Label>{label}</Label>
      <span className="font-display text-2xl text-ink">{value}</span>
      {hint ? <span className="font-body text-xs text-ink-soft">{hint}</span> : null}
    </Card>
  );
}

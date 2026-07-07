import { Button } from "@/components/atoms/Button";
import { Label } from "@/components/atoms/Label";
import type { ChartKind } from "@/types/sales";

interface ChartTypeToggleProps {
  value: ChartKind;
  onChange: (kind: ChartKind) => void;
}

const OPTIONS: { value: ChartKind; label: string }[] = [
  { value: "bar", label: "Bar" },
  { value: "line", label: "Line" },
  { value: "pie", label: "Pie" },
];

export function ChartTypeToggle({ value, onChange }: ChartTypeToggleProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label>Chart type</Label>
      <div className="flex gap-2">
        {OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            active={value === opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={value === opt.value}
          >
            {opt.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

import { Input } from "@/components/atoms/Input";
import { Label } from "@/components/atoms/Label";

interface ThresholdFilterProps {
  value: number;
  onChange: (value: number) => void;
  max: number;
}

export function ThresholdFilter({ value, onChange, max }: ThresholdFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="threshold-input">Minimum monthly sales</Label>
      <div className="flex items-center gap-3">
        <Input
          id="threshold-input"
          type="number"
          min={0}
          max={max}
          step={500}
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-32"
          aria-describedby="threshold-hint"
        />
        <input
          type="range"
          min={0}
          max={max}
          step={500}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-navy"
          aria-label="Minimum monthly sales slider"
        />
      </div>
      <span id="threshold-hint" className="font-body text-xs text-ink-soft">
        Months below this threshold are dimmed on the chart.
      </span>
    </div>
  );
}

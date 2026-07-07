import { Button } from "@/components/atoms/Button";
import { Label } from "@/components/atoms/Label";
import type { Year } from "@/types/sales";

interface YearTabsProps {
  years: Year[];
  activeYear: Year;
  onChange: (year: Year) => void;
}

export function YearTabs({ years, activeYear, onChange }: YearTabsProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label>Sales year</Label>
      <div className="flex gap-2">
        {years.map((year) => (
          <Button
            key={year}
            active={year === activeYear}
            onClick={() => onChange(year)}
            aria-pressed={year === activeYear}
          >
            {year}
          </Button>
        ))}
      </div>
    </div>
  );
}

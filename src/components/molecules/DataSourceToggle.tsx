import { Button } from "@/components/atoms/Button";
import { Label } from "@/components/atoms/Label";

export type DataSource = "mock" | "api";

interface DataSourceToggleProps {
  value: DataSource;
  onChange: (source: DataSource) => void;
  loading?: boolean;
}

export function DataSourceToggle({ value, onChange, loading }: DataSourceToggleProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label>Data source</Label>
      <div className="flex gap-2">
        <Button active={value === "mock"} onClick={() => onChange("mock")}>
          Mock data
        </Button>
        <Button active={value === "api"} onClick={() => onChange("api")}>
          {loading && value === "api" ? "Loading…" : "Live API"}
        </Button>
      </div>
    </div>
  );
}

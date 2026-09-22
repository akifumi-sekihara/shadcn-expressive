import { ToggleGroup, ToggleGroupItem } from "@/registry/ui/toggle-group";

export function SegmentedControlRecipe() {
  return (
    <ToggleGroup
      aria-label="表示期間"
      defaultValue={["week"]}
      spacing={0}
      variant="outline"
    >
      <ToggleGroupItem value="day">日</ToggleGroupItem>
      <ToggleGroupItem value="week">週</ToggleGroupItem>
      <ToggleGroupItem value="month">月</ToggleGroupItem>
    </ToggleGroup>
  );
}

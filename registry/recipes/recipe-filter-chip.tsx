import { CheckIcon } from "lucide-react";

import { Toggle } from "@/registry/ui/toggle";

export function FilterChipRecipe() {
  return (
    <Toggle variant="outline" aria-label="お気に入りのみ" className="group">
      <CheckIcon
        aria-hidden="true"
        className="hidden group-data-pressed:inline"
      />
      お気に入り
    </Toggle>
  );
}

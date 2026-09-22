import { SparklesIcon } from "lucide-react";

import { Button } from "@/registry/ui/button";

export function ShapeMorphRecipe() {
  return (
    <Button className="transition-[border-radius,background-color] active:rounded-xl motion-reduce:transition-none">
      <SparklesIcon aria-hidden="true" />
      ひらめきを残す
    </Button>
  );
}

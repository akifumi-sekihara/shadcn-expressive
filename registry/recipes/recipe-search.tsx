import { SearchIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "@/registry/ui/input-group";

export function SearchRecipe() {
  return (
    <form action="/" aria-label="サイト検索">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          name="q"
          aria-label="検索語"
          placeholder="何を探していますか？"
          type="search"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton type="submit" variant="secondary">
            検索
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

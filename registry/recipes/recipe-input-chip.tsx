import {
  Combobox,
  ComboboxValue,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  useComboboxAnchor,
} from "@/registry/ui/combobox";

const topics = ["デザイン", "開発", "アクセシビリティ", "リサーチ"];
export function InputChipRecipe() {
  const anchor = useComboboxAnchor();
  return (
    <Combobox multiple items={topics} defaultValue={[topics[0]]}>
      <ComboboxChips ref={anchor}>
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((value) => (
                <ComboboxChip key={value} aria-label={value}>
                  {value}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label="トピック"
                placeholder="トピックを追加"
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>候補がありません</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

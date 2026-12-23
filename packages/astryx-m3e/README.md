# astryx-m3e

[Astryx](https://github.com/meta/astryx)でMaterial 3 Expressiveを再現するテーマと部品です。寸法・色・角丸はGoogleが公開しているトークン（`@material/web` 2.5.0）から生成し、描画結果をテストで照合しています。

非公式の習作です。GoogleともMetaとも関係ありません。npmには未公開で、名前も仮です。

## 含まれるもの

| 種類 | 内容 |
| --- | --- |
| `m3e` テーマ | 明暗の配色、Expressiveのspring、Astryx標準のButton・ToggleButton・Switchの見た目 |
| `M3Button` | 5サイズ、5種類、丸と角。押すと角が締まる |
| `M3ToggleButton` | 選択で色と形が入れ替わる |
| `M3ButtonGroup` | 標準型は押したボタンが15%広がり、隣が縮む。連結型は内側の角だけ小さい |
| `M3Slider` | 5サイズ、中央起点、目盛り、値の表示。中身はブラウザ標準の `<input type="range">` |

## 使い方

```tsx
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "astryx-m3e/themes/m3e.css";
import "astryx-m3e/components.css";
import { Theme } from "@astryxdesign/core/theme";
import { M3Button } from "astryx-m3e/components/M3Button";
import { m3eTheme } from "astryx-m3e/themes/m3e";

export const App = () => (
  <Theme theme={m3eTheme}>
    <M3Button label="保存" size="m" />
  </Theme>
);
```

部品はTypeScriptのソースのまま配るので、導入先のビルドがTSXを変換できる必要があります。フォントのRoboto Flexは同梱していません。導入先で読み込まない場合はRobotoかシステムのフォントで表示します。

## 開発

```sh
pnpm install
pnpm dev     # http://127.0.0.1:5180/gallery/
pnpm build   # 公式トークンの読み込みとテーマの生成
pnpm check   # 書式、lint、型、Astryxの追加パッケージとしての検査
pnpm test    # Chromeで描画し、公式トークンと照合
```

`themes/m3e/m3e.*` と `themes/m3e/tokens.generated.ts` は生成物です。`themes/m3e/m3eTheme.ts` か `scripts/generate-tokens.mjs` を直して `pnpm build` を実行してください。

Astryxはベータ版で、0.x の更新で互換性が切れることがあります。そのため対応範囲を0.7系に絞っています。

## まだ無いもの

- 押した位置から広がる波紋（ripple）
- ボタン、スイッチ、スライダー以外の部品
- スイッチとスライダーの中のアイコン、縦向きのスライダー、範囲指定のスライダー
- Chrome以外のブラウザと実機での確認

## ライセンス

MIT。取り込んだ値と参考にした実装は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) にあります。

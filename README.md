# shadcn-expressive

> Material 3 Expressiveの再現版は、[Astryx](https://github.com/meta/astryx)の追加パッケージとして [`packages/astryx-m3e`](packages/astryx-m3e/README.md) で作り直しています。以下は以前のshadcn/ui版の説明です。

Base UI＋NovaのAPIと寸法を維持して、Material 3 Expressiveに着想を得たshape・surface・状態表現を導入するソースレジストリです。26 UI部品、5レシピ、任意テーマ、操作可能なギャラリーを含みます。

M3E公式実装ではありません。旧Radix版の移行、Materialのdp寸法、spring、ripple、隣接ボタンの連動変形は対象外です。

## 開発

```sh
mise install
pnpm install --frozen-lockfile
pnpm dev
```

[ギャラリー](http://127.0.0.1:5173/)と[比較fixture](http://127.0.0.1:5173/fixtures)を開きます。標準版の比較は `/fixtures?baseline=nova` です。

| 用途                              | 固定版        |
| --------------------------------- | ------------- |
| Node.js 最新LTS（2026-09-22確認） | 24.21.0       |
| pnpm                              | 11.15.1       |
| Vite+                             | 0.3.3         |
| Ultracite                         | 7.12.0        |
| Lefthook                          | 2.1.14        |
| React / React DOM                 | 19.2.3        |
| Base UI                           | 1.8.0         |
| Tailwind CSS                      | 4.3.3         |
| cn                                | 0.2.6         |
| 検証CLI                           | shadcn 4.21.0 |

Ultraciteの `ultracite/oxfmt` と `ultracite/oxlint/{core,react}` を `vite.config.ts` の `fmt` / `lint` に直接適用しています。フォーマット・lintはVite+から実行し、厳密な型チェックはTypeScriptで別途実行します。上流の宣言順・DOM・合成構造を保つための局所的なlint例外は同ファイルに明示しています。

```sh
pnpm check            # Ultracite経由のformat/lint + strict TypeScript
pnpm test             # 26部品のexport/registry、独立導入、SSR
pnpm test:e2e         # Chromium実操作・Nova比較・axe
pnpm registry:build   # バージョン固定JSONを生成
pnpm build           # registry + ギャラリーの本番ビルド
pnpm test:install     # 一時プロジェクトで実CLI導入/再導入/rollback（dev serverが必要）
```

Playwrightは `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` を指定できます。Linuxで `/usr/bin/chromium` があれば利用し、それ以外では `pnpm exec playwright install chromium` で用意したブラウザを利用します。

Lefthookはpre-commitで `pnpm check`、pre-pushで `pnpm test && pnpm build` を実行します。Gitのないソース配布ではhookインストールをスキップし、clone／Git初期化後の `pnpm prepare` で有効化します。

## 利用するプロジェクトへの導入

既存のBase UI＋Nova／Tailwind 4プロジェクトを対象にしてください。新規作成の場合、検証したコマンドは次の通りです。

```sh
pnpm dlx shadcn@4.21.0 init --template vite --base base --preset nova
```

開発サーバーを起動した状態で、導入先の `components.json` の `registries` に追記します。公開済みnamespaceではなく、各プロジェクト内のローカル設定です。

```json
{
  "registries": {
    "@expressive": "http://127.0.0.1:5173/r/v0.2.0/base-nova/{name}.json"
  }
}
```

```sh
pnpm dlx shadcn@4.21.0 add @expressive/button --dry-run
pnpm dlx shadcn@4.21.0 add @expressive/button --diff
pnpm dlx shadcn@4.21.0 add @expressive/button
```

既存コードをコミットしてから差分を確認してください。編集済みファイルには三者差分で統合します。通常の導入に `--overwrite`、`init --force`、preset再適用は不要です。初期化済みの旧Radixプロジェクトをnamespace設定だけで移行することはできません。

部品はUI aliasへ同名で配置されます。自レジストリの依存は版固定URLで参照します。Buttonを導入してもToast、DayPicker、Embla、任意テーマは追加されません。既存のCSS変数、utils、font、icon設定、`--radius`、`--spacing`は書き換えません。配布アイコンはLucideへ解決済みです。他のアイコンライブラリへの自動変換は保証しません。

## 配布アイテム

| 分類 | UI item |
| --- | --- |
| アクション | button, button-group, toggle, toggle-group |
| 入力 | input, textarea, input-group, checkbox, radio-group, switch, select, combobox, slider |
| サーフェス | card, badge, separator, tabs |
| オーバーレイ | dialog, alert-dialog, popover, dropdown-menu, tooltip, sheet |
| フィードバック | progress, spinner, toast |

Field、Label、Calendar、Carousel、Sidebarなどは標準部品を利用します。同じ内容のfork itemは作成していません。

任意レシピは `recipe-search`、`recipe-segmented-control`、`recipe-filter-chip`、`recipe-input-chip`、`recipe-shape-morph` です。`@components/expressive/` へ配置され、primitiveとは別に編集できます。

## テーマと合成

共通CSSのimportや専用Providerは不要です。全追加トークンにはTSX内のfallbackがあります。まとめて調整する場合のみ、`@expressive/theme` を追加し、生成された `src/styles/expressive/theme.css` を既存のCSSからimportしてください。標準色は導入先の値がそのまま使われます。

- Buttonの標準高さはxs=24、sm=28、default=32、lg=36pxです。iconサイズも同じ寸法です。
- `buttonVariants` はnative anchor／router Linkの装飾にも使用できます。
- フォーム送信には `type="submit"` を明示します。
- ToggleGroupのvalueは単一選択でも配列です。
- ComboboxInputのclassNameは外側のInputGroupへ適用されます。関数形式でもこの適用先を維持します。
- Sliderの `aria-label` / `aria-labelledby` は内部の操作可能なthumbへも届きます。rangeの直接ラベルには番号がつきます。
- ComboboxのEscape操作はBase UIの既定挙動です。閉じた状態でEscapeすると選択がクリアされることがあります。
- 局所テーマはPortalを越えて自動伝播しません。DialogContent、SelectContentなどへ同じCSS変数／classを明示し、nested portalにも個別に指定してください。
- Toastは既存の `Toaster` / manager / Providerを利用します。SonnerのAPIではありません。

## ソースと差分

- `registry/ui/`: 配布する通常TSX。ここを直接編集します。
- `registry/recipes/`, `registry/theme.css`: 任意の導入物。
- `vendor/upstream/`: 指定コミットの原本とMITライセンス。
- `fixtures/nova/ui/`: NovaスタイルとLucideを展開した基準fixture。Calendar／Carousel／Sidebarは混在試験のため本レジストリの依存を参照します。
- `tests/props-contracts.ts`: 全公開React部品のpropsの双方向代入互換チェック。
- `docs/upstream.json`, `docs/compatibility.md`: 原本・補正理由・運用方針。
- `docs/verification.md`: 実測結果と確認範囲。

本番配布用の生成時はURLを指定します。

```sh
REGISTRY_ORIGIN=https://your-registry.example pnpm build
```

生成される `dist/r/v0.2.0/base-nova/` をギャラリーと一緒に静的配信できます。現在の既定はローカルURLで、外部公開はしていません。一度公開した版のJSONは変更せず、新しい版のパスを追加してください。再生成スクリプトは配布TSXをJSONへ詰めるだけで、上流のコード生成基盤ではありません。

rollbackはTSXだけでなく、追加CSSとimport、`components.json`、package manifest、lockfileを同じ変更単位で復元します。

## 参照とライセンス

[shadcn/ui固定コミット](https://github.com/shadcn-ui/ui/tree/98a1fe67b439324ddc857f47fbdce056600a4329)、[Base UI](https://base-ui.com/react/overview/releases)、[Material Components for Compose](https://developer.android.com/develop/ui/compose/components)、[Compose Material 3リリース](https://developer.android.com/jetpack/androidx/releases/compose-material3)、[matraic/m3e](https://github.com/matraic/m3e)、[Beer CSS](https://github.com/beercss/beercss)、[m3e-canvas](https://github.com/lnkiai/m3e-canvas)を参照しました。後者の参考実装をruntime依存へ組み込んではいません。

shadcn由来のコードはMITです。配布JSON内のTSXにも原著作権表示とライセンスを含めています。原本は `vendor/upstream/LICENSE.md`、本プロジェクト全体の表示は `LICENSE` を参照してください。

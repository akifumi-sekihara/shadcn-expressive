# 検証結果（2026-09-22）

初期版26 UI item、5レシピ、任意テーマの実装とローカル配布を完了しました。以下はこの作業環境で実際に実行した結果です。将来の上流版、全ブラウザ、任意の利用者テーマに対する無条件の互換保証ではありません。

## 実行環境

Node.js 24.21.0、pnpm 11.15.1、Vite+ 0.3.3、Ultracite 7.12.0、React 19.2.3、Base UI 1.8.0、Tailwind 4.3.3、cn 0.2.6、shadcn CLI 4.21.0。Chromium 151.0.7922.173／Arch Linuxを使用しました。

最新LTSは[Node公式の配布一覧](https://nodejs.org/dist/index.json)から24.21.0と確認し、`.node-version`、`mise.toml`、package enginesを固定しています。

## 結果

| 試験 | 実測結果 |
| --- | --- |
| `pnpm check` | Ultraciteプリセット経由のformat/lint、strict TypeScriptが成功 |
| 公開props | 129個の公開React部品を標準版と双方向代入で比較し成功 |
| `pnpm test` | 29件成功（26 itemのexport/配布ソース、最小依存、任意テーマ、SSR） |
| `pnpm build` | 32 registry JSONとギャラリーを正常生成。ビルド警告なし |
| 本番ビルドのPlaywright | 28件成功、Chromiumで12.8秒 |
| axe | light/darkのギャラリーでWCAG 2 A/AA・2.1 AAルールの違反0件 |
| CLI lifecycle | 新規Base UI＋Nova初期化→別UI aliasへの全26部品導入→consumer build→再導入→任意theme/recipe導入→rollbackが成功 |
| 編集済みファイル | dry-run/diff後にファイルhash不変。通常ファイルの上書き候補もCLIが表示 |
| 既存設定保全 | components.json、ブランドCSS、utilsのhashを導入前後で比較し不変 |
| rollback | ソース・設定・package manifest・lockfileを使い捨てGitリポジトリで復元しhash一致 |
| Lefthook | プロジェクトのGit初期化後にvalidateとpre-commit/pre-pushの登録に成功 |

`shadcn-expressive`としてGitを初期化し、Lefthookを登録しました。clone後は `pnpm install` のprepareで登録されます。

## ブラウザで確認した範囲

標準NovaとM3Eを同じ依存版で比較し、Buttonの8サイズ、通常buttonと明示submit、Enter送信、reset、required、submitter、render要素／関数、ref、リンク、className上書き、DialogのEscape・再開閉・キャンセル・フォーカス復帰、Select/Comboboxのキー選択、Progressの0/途中/完了/不定/独自max、Toast managerの追加・更新・action・closeを確認しました。

M3E側ではさらに以下を検証しています。

- scalar/array/rangeのSliderのthumb数と数値イベント、トラックの実寸、縦向きの幾何。
- ToggleGroupの配列値・eventDetails・縦キー操作、関数styleを使ってもspacingが保持されること。
- state依存className、ComboboxInputの外側groupへの適用先、native ref/focusの維持。
- 入力とComboboxでcompositionイベント中の文字列を保持できること。
- DialogのTabによるフォーカス閉じ込め、外側クリック、局所テーマとnested portalへの明示的テーマ指定。
- Chipの複数選択・削除、Menuのチェック状態、AlertDialogのcancel、Tooltipのキーボード表示・Escape。
- reduced motionでSpinnerの回転停止、Toastの時間的遷移停止とstack transformの保持、pointer swipeによる通知削除。
- light/dark、390px幅、200%文字サイズ、強制色モードでの操作と横溢れ。
- 標準Calendarの月移動、標準Carouselの移動、標準Sidebarの描画。これらがimportするButton等はM3E版です。

## 目視確認

[light / desktop](screenshots/gallery-light.png)、[dark / desktop](screenshots/gallery-dark.png)、[light / mobile](screenshots/gallery-light-mobile.png)、[dark / mobile](screenshots/gallery-dark-mobile.png)を保存しています。desktopのSliderトラック、Tabs/Separator、モバイルの折り返しと色を確認しました。

## 検証の限界

OSの実IME変換候補ウィンドウ、保存済みautofillプロファイル、実機タッチ、スクリーンリーダーの音声出力、Firefox/WebKit、実利用者の独自フォント／ブランド／ローカル改変は未検証です。composition試験は合成イベントと実DOM入力であり、OSのIME操作を完了したと扱いません。axeの違反0件だけでアクセシビリティ全体を保証しません。

Calendar/Carousel/Sidebarは代表操作の混在試験です。上流dashboard block全経路の包括試験ではありません。データを大量に入れた性能や、ネットワーク負荷下でのhydrationは別の検証対象です。

Base UI自体に由来する制約と補正内容は [compatibility.md](compatibility.md) に記録しています。特にuncontrolled Checkboxのnative reset、Tooltipの明示的な説明関連付け、閉じたComboboxでのEscapeは、外観レジストリで独自状態へ置き換えていません。

## 証跡と再実行

機械可読の要約は `docs/verification.json`。詳細のCLIログは `.artifacts/install/`、ブラウザ結果と必要時のtraceは `test-results/` に保存されます。後者2つは生成物のためGit管理から除外しています。

```sh
pnpm dev
# 別ターミナル
pnpm check
pnpm test
pnpm test:install
pnpm build
pnpm test:e2e
```

本番ビルドで確認する場合は `pnpm exec vp preview --host 127.0.0.1 --port 4173` を起動し、`TEST_BASE_URL=http://127.0.0.1:4173 pnpm test:e2e` を実行します。

外部ホスティングへの公開は実施していません。生成された版固定JSONはローカルで利用できます。

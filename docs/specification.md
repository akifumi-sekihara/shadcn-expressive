# M3E着想のshadcn/uiレジストリ仕様 v0.2

## 現行Base UI＋Nova互換版

**調査日：2026年9月22日**
**本仕様は前案を置き換えます。実装・ビルド・ブラウザでの実動作検証は未実施です。**

互換対象を、旧 `new-york-v4`／Radixではなく、**現行shadcn/uiのBase UI版＋Novaスタイル**へ変更します。Base UIは公式が新規開発向けに推奨する基盤であり、NovaはCLIの既定プリセットです。ただし、**「Base UIが推奨されていること」と「すべての既存Radixアプリを移行すべきこと」は別**で、公式もRadixの継続利用を認めています。([shadcn/ui][1])

今回の変更は、依存パッケージ名の置換だけではありません。`render` による合成、Buttonのフォーム動作、`eventDetails`、状態属性、Combobox、Toast、Progress、寸法、`cn`、registry配布まで、現行実装を基準に再定義します。

以下では、**公式資料の事実を「公式」、静的コード読解を「ソース」、採用する設計を「仕様」、実行確認が必要なものを「要検証」**として区別します。明示がない設計上の決定は「仕様」です。

---

# 1. 推奨するプロダクト定義と設計上の決定事項

## 1.1 プロダクト定義

> **現行shadcn/uiのBase UI版を使用する開発者が、名前・props・部品構成・状態管理・Tailwindによる編集方法を維持しながら、M3Eに着想を得た外観を導入できるソースレジストリ。**

このレジストリの互換性は、**「現行shadcnのAPIを保つ」こと**に対して設定します。古いRadix版のAPIを、新しいBase UI版の内部で模倣する互換レイヤーは作りません。

移行工程を、次のように分けます。

```text
旧Radix／旧New York
    ↓ 基盤・API・寸法の移行。必要な利用者だけが実施
現行shadcn Base UI＋Nova
    ↓ 本レジストリが担当する、主に外観の変更
M3E-inspired Base UI＋Nova互換コンポーネント
```

**既にBase UI＋Novaを使っている利用者には、最初の工程は不要です。**

## 1.2 主要な決定

| 項目                   | 採用する仕様                                          | 理由                          |
| -------------------- | ----------------------------------------------- | --------------------------- |
| 互換基盤                 | **shadcnのBase UI版**                             | 現行の推奨に合わせる                  |
| 基準スタイル               | **Nova**                                        | 互換性の寸法基準を一つに固定する            |
| 実装方式                 | 上流の構造・動作を残した、スタイル変更主体のTSX                       | 既存コードとblocksの前提を保ちやすい       |
| 名前・export            | `Button`、`DialogContent`、`ComboboxChip`等の現行名を維持 | Material用語の学習を要求しない         |
| 合成方法                 | 現行の `render` を維持                                | `asChild` の独自互換層を追加しない      |
| イベント                 | Base UI由来の追加引数を含めて維持                            | `eventDetails` 等をラッパーで失わせない |
| スタイル統合               | 現行と同じ **`cn` パッケージ**                            | 最新の配布方式に合わせる                |
| 寸法                   | **Novaの高さ・余白・文字サイズを維持**                         | 旧New YorkやMaterialの寸法を混ぜない  |
| テーマ                  | 既存の標準CSS変数・ブランド・dark modeを保持                    | 部品導入をアプリ全体のリブランドにしない        |
| 共通CSS                | **必須にしない**。共通調整用CSSは任意                          | 単体導入を軽くし、グローバル変更を避ける        |
| Provider             | **M3E専用Providerは追加しない**                         | 既存の機能的Providerまで撤去しない       |
| 通知                   | 現行の **Base UI版Toast** を主対象にする                   | Sonner前提の旧仕様を更新する           |
| Chip付き入力             | 現行の **Combobox系部品を利用**                          | 既にある操作・削除・選択状態を再実装しない       |
| motion               | CSSによる状態遷移・簡略な入退場                               | 追加のmotionライブラリを必須にしない       |
| 複数基盤                 | 初期版では対応しない                                      | Radix／RACへの抽象化を作らない         |
| npm runtime版・swizzle | 初期版では提供しない                                      | registryでソースを所有できるため        |

現行shadcnのコンポーネントは `cn` パッケージへ移行しています。既存プロジェクトの `lib/utils.ts` は引き続き利用できるため、**本レジストリの導入を理由に利用者のutilsを上書きしたり、既存依存を一括削除したりはしません。**([shadcn/ui][2])

## 1.3 忠実度の上限

**配色の役割、shape、surface、状態の区別を取り込み、操作と組み立て方はshadcnを優先します。**

Materialのfloating label、物理spring、隣接要素へ伝播する変形、Androidのスクロール連携・戻る動作までを、既存部品の内部へ強制的に持ち込みません。

---

# 2. 調査した資料・実装と、参考レジストリの比較

## 2.1 shadcnの基準ソース

基準コミットは、調査時に確認した次のものです。

**[`shadcn-ui/ui@98a1fe67b439324ddc857f47fbdce056600a4329`](https://github.com/shadcn-ui/ui/commit/98a1fe67b439324ddc857f47fbdce056600a4329)**
コミット日：2026年9月21日。

対象は次のパスです。

| 対象             | パス                                       |
| -------------- | ---------------------------------------- |
| Base UI版の部品    | `apps/v4/registry/bases/base/ui/`        |
| Novaのスタイル定義    | `apps/v4/registry/styles/style-nova.css` |
| Base UI版blocks | `apps/v4/registry/bases/base/blocks/`    |
| 依存バージョンの参考     | `apps/v4/package.json`                   |

重点的に読解したのは、Button、Input、Field、Dialog、Select、Combobox、ToggleGroup、Slider、Progress、Toast、Drawer、Calendar、Carousel、Novaのスタイル定義、dashboardのheaderです。

**生成後のインストール成果物そのものは確認できていません。** 著者用ソースとNovaのスタイル定義は確認していますが、CLIによる展開、アイコン変換、alias変換後の最終TSXは、実装時の検証対象です。

## 2.2 ソース基準と依存バージョンを分ける

ここは重要です。

**公式：** Base UIの最新安定版は、2026年9月4日公開の **1.8.0** です。
**ソース：** 今回確認したshadcnのdocsアプリは、`@base-ui/react: 1.6.0` を指定しています。両者は一致していません。([Base UI][3])

したがって、仕様上の基準を以下に固定します。

| 区分                 | 採用基準                                |
| ------------------ | ----------------------------------- |
| 公開API・部品構成・スタイルの原本 | 上記shadcnコミットのBase UI＋Nova           |
| 初期版の主検証対象          | **Base UI 1.8.0**                   |
| React              | React 19系。主fixtureは上流に合わせた19.2.3    |
| Tailwind           | Tailwind CSS 4系。主fixtureは4.3系       |
| スタイル統合             | `cn` 0.2系                           |
| CLI                | ソース上の4.21.0を検証開始点とし、公開時に実際に試験した版を記録 |

**「shadcnが1.8.0で動作確認済み」とは扱いません。**

実装担当者は、まず標準のBase UI＋Novaを1.8.0で検証し、その後、**同じ依存バージョンのままM3E版へ差し替えて比較**します。依存更新による変化と、外観変更による変化を混ぜないためです。

## 2.3 現行shadcnの基盤と実際の対応範囲

現行CLIには `base`、`radix`、`aria` の選択肢があります。しかし、**基盤名は、すべての部品の内部実装やAPIが統一されていることを意味しません。**([shadcn/ui][4])

今回のBase UI版でも、次のように実装が分かれています。

| 部品                                    | 確認した内部実装                              | 本仕様での扱い                    |
| ------------------------------------- | ------------------------------------- | -------------------------- |
| Button                                | Base UI Button                        | そのまま維持                     |
| Input                                 | Base UI Input。ただし公開型はHTML inputのprops | ラッパーの公開契約を維持               |
| Field                                 | ネイティブ要素を組み合わせたshadcn独自の構成             | Base UI Fieldへ勝手に置換しない     |
| Dialog／Select／Combobox／Progress／Toast | Base UIの対応primitive                   | 状態・操作を維持                   |
| Drawer                                | Base UI Drawer＋shadcn側のContext・配置処理   | Vaul前提に戻さない                |
| Calendar                              | React DayPicker                       | Base UIの日付入力とみなさない         |
| Carousel                              | Embla                                 | Material Carouselと同一とは扱わない |

これらは各ソースで確認しています。全コンポーネントの全経路について、同等性を検証したという意味ではありません。

## 2.4 Material側の資料

棚卸しの起点は、公式の[Material Components一覧](https://developer.android.com/develop/ui/compose/components)です。この一覧自体は2025年7月更新のため、**Expressiveの追加・変更は、2026年9月までの公式リリースノートとAndroidXソースで補完**します。 ([Android Developers][5])

参照した主な公式実装は、次のものです。

| 参照                    | 確認した内容                                         |
| --------------------- | ---------------------------------------------- |
| `ColorLightTokens.kt` | primary、container、surface、outline、inverse等の色役割 |
| `ShapeTokens.kt`      | shapeの段階とfull形状                                |
| `MotionScheme.kt`     | spatial／effectsを区別するspring設計                   |
| `ButtonGroup.kt`      | 押された子の拡大と隣接要素の圧縮                               |
| `LoadingIndicator.kt` | 複数の図形を変形させるloading表現                           |

これらを、Webでそのまま使えるAPIやCSS値とはみなしません。特に、**dpをCSS pxへ直訳すること、springを単一のdurationへ変換しただけで同等とすることはしません。**

## 2.5 参考レジストリの比較

前段で取得した公開ソースのうち、設計上の参考になる4件を使用します。

| レジストリ            | 維持しているもの                        | 拡張・追加されるもの                                  | 混在・衝突の考え方                       | 今回借用する／しない設計                                        |
| ---------------- | ------------------------------- | ------------------------------------------- | ------------------------------- | --------------------------------------------------- |
| **Neobrutalism** | Buttonという名前、CVA、className、ソース所有 | Base UI Button、独自variant、色・shadow・移動表現、独自寸法 | 標準variant・寸法と異なるため、そのまま完全互換ではない | **借用：** TSX＋トークンで大きく外観変更。**不採用：** 標準variantや寸法の置換   |
| **tweakcn**      | 部品APIを変更せず、標準テーマ変数を使用           | 色、font、radius、shadow、spacing等のテーマ出力         | グローバル変数の変更は未移行部品にも及ぶ            | **借用：** テーマを独立した導入物にする。**不採用：** 既存ブランド・spacingの自動置換 |
| **Animate UI**   | Dialog等の親しみやすい部品名               | motion依存、内部Context、状態補助、マウント制御、一部API差分      | 高度な表現を得る代わりに、標準と同じ契約ではなくなる      | **借用：** 高度表現を別部品として分離。**不採用：** コア全体へのmotion状態層      |
| **Kibo UI**      | 標準shadcn部品を下位部品として合成            | 独自の上位部品・専用パス・部品単位の依存                        | 標準部品を直接置換しない追加型の導入が可能           | **借用：** レシピ・複合部品の別配置。**不採用：** 基本Buttonまで別名・別階層にすること |

確認したsnapshotとファイルは以下です。

| 対象           | snapshot／主な確認ファイル                                                        |
| ------------ | ------------------------------------------------------------------------ |
| Neobrutalism | `3306a802…`／`src/components/ui/button.tsx`                               |
| tweakcn      | `a3b47b37…`／`utils/registry/themes.ts`                                   |
| Animate UI   | `efeb96ff…`／`apps/www/registry/primitives/radix/dialog/index.tsx`        |
| Kibo         | `3d63cdb1…`／`apps/docs/lib/package.ts`、`packages/announcement/index.tsx` |

Neobrutalismの確認したButtonは標準と異なるvariant・寸法を持ちます。tweakcnはグローバルなtheme変数を出力します。Animate UIで読解したのは**Radix版Dialogの例**であり、その差分を同プロジェクトのBase UI版すべてへ一般化しません。Kiboは専用配置と標準部品への依存を生成しています。

---

# 3. 対象とするshadcnの基準・互換性契約

## 3.1 正式な互換対象

**主対象は「現行Base UI＋Novaの標準コード、またはそのAPIを保ったローカル派生」です。**

| 導入先                       | 対応方針                           |
| ------------------------- | ------------------------------ |
| 基準snapshot相当のBase UI＋Nova | 呼び出し側を変更しない移行を目標とする            |
| Base UI＋Novaのローカル編集版      | 三者差分で統合する                      |
| Base UI＋別スタイル             | APIが似ていても、寸法互換性は初期版の保証対象外      |
| 旧Radix／New York           | 基盤移行を別工程にする                    |
| React Aria版               | 初期版の直接置換対象外                    |
| Tailwind 3                | 初期版の対象外                        |
| 独自icon・font設定             | 設定を勝手に変更しない。主fixture以外は差分確認が必要 |

Nova採用は、すべてのプリセットの外観・寸法へ同時に対応するという意味ではありません。

## 3.2 互換性契約

以下は、実装後の受入条件です。

| 領域         | 維持する契約                             | 保証しないもの                 |
| ---------- | ---------------------------------- | ----------------------- |
| import     | 既存のUI aliasとファイル名                  | 任意のbarrel exportの自動修正   |
| export     | 基準版の公開export一式                     | Material名への別名export追加   |
| props      | **shadcnラッパーが公開している型**             | Base UI内部APIの無条件な全面公開   |
| 既定値        | variant、size、orientation、popup設定等  | Materialに合わせた暗黙変更       |
| 状態         | controlled／uncontrolledの責務と値の形     | 独自store、二重状態            |
| イベント       | 引数・追加情報・キャンセル等の契約                  | `eventDetails`を捨てる単純ラップ |
| ref        | 基準版と同じ意味の要素へ渡す                     | 装飾wrapperへの付け替え         |
| 合成         | `render`の要素指定・関数指定                 | `asChild`互換shim         |
| DOM        | 原則として基準版の構造を維持                     | wrapper追加を無条件で非破壊とみなすこと |
| data属性     | 実際に存在するslot・状態属性を維持                | Radix形式の属性を自動追加すること     |
| className  | 基準版と同じ適用先・状態・merge順                | root指定が全内部要素に届くこと       |
| フォーム       | name、値、送信、reset、required、disabled等 | Material用フォーム状態管理への変更   |
| loading    | 既存propsとSpinnerの合成                 | 必須の独自`loading` prop     |
| validation | 現行の入力・Field・ARIAの関係                | label／errorの自動関連付けの追加   |
| 寸法         | Novaの高さ、padding、gap、文字サイズ等         | ピクセル完全一致、M3寸法との一致       |
| テーマ        | 標準変数・light/dark・ブランド               | 局所テーマのPortalへの自動伝播      |
| 更新         | snapshot単位で検証する                    | 将来のあらゆる最新版との無条件互換       |

## 3.3 Base UI版で特に維持する事項

### Button：`render`とリンクを区別する

Base UIのButtonはbuttonとしての意味を持ちます。**リンクを表示したいとき、`render={<a />}` に機械的置換しません。** 現行shadcnの公式案内は、`buttonVariants` でnative anchorやルーターのLinkを装飾する方法です。([shadcn/ui][6])

また、Base UIのButtonをsubmitボタンにするには `type="submit"` を明示します。旧ネイティブbuttonの暗黙submitへ戻しません。([Base UI][7])

### Input：基盤の型とラッパーの型を混同しない

現行InputはBase UI Inputを使っていますが、公開型は `React.ComponentProps<"input">` です。

したがって、M3E版でも通常の `onChange(event)`、`value`、`name` 等を維持し、見た目のために `onValueChange(value)` や `render` を新しい必須APIとして導入しません。

### Field：Base UI Fieldへ置き換えない

現行shadcnのFieldは、ネイティブ要素とLabel等の合成です。Base UI FieldのContextを自動的に提供する部品ではありません。

`htmlFor`、`id`、`aria-describedby`、`aria-invalid` 等の関連付けを、外観変更時に別方式へ変えません。

### ToggleGroup：値の型をRadix流に戻さない

Base UI ToggleGroupの値は、単一選択でも配列です。`multiple` の既定値はfalseで、イベントには値配列と追加情報が渡されます。shadcn側の `spacing` は既定値2です。([Base UI][8])

`type="single"` と文字列値を受け付ける旧Radix互換APIは追加しません。

### Select：Positionerと選択位置の契約を維持する

基準版の `SelectContent` は、Portal、Positioner、Popup、List等から構成され、`alignItemWithTrigger` の既定値はtrueです。該当状態ではアニメーションを抑止するクラスもあります。

これを「M3らしいpopupにしたい」という理由で削除せず、幅・配置・スクロール・選択項目との位置関係を維持します。

### Progress：旧版向けの修正を持ち込まない

現行Base UI版Progressは、既にRootへ `value` を渡し、`ProgressLabel`、`ProgressValue` 等も公開しています。

**前案にあった「Rootへvalueを渡す修正」は撤回します。** 独自の正規化や割合計算を追加せず、Base UIの実装へ委ねます。

## 3.4 data属性とclassNameの適用先

**属性名を全コンポーネントで統一し直しません。**

| 対象            | 維持する内容                                                         |
| ------------- | -------------------------------------------------------------- |
| Popup系        | `data-open`／`data-closed`、入退場用属性など、そのprimitiveが出すもの            |
| Checkbox等     | checked・indeterminate等に対応する実際の属性                               |
| Toggle        | pressed状態を表す実際の属性                                              |
| orientation   | `data-horizontal`／`data-vertical`等、基準版の形式                      |
| Button        | `data-slot="button"`。基準ソースが自動出力しない `data-size` 等を前提にしない        |
| ComboboxInput | `className`が外側のInputGroupに適用される基準構造を維持                         |
| Slider        | rootのclassNameと、内部Controlのスタイルを区別                              |
| Positioner    | `--anchor-width`、`--available-height`、`--transform-origin`等を保全 |

Button、ComboboxInput、Slider、Selectの実装では、この違いが確認できます。**「同名のclassNameだから同じDOMへ付く」とは扱いません。**

---

# 4. コンポーネント対応表

## 表の読み方

以下の「実装・再現範囲・省略・変更量・時期」は本仕様の決定です。

**E差分**

* **追加**：Expressiveで導入・展開された系統。
* **更新**：Expressive関連の拡張を公式資料・実装で確認。
* **継続**：従来M3から存在する部品。今回、E固有の差分を確定していないものを含む。変更なしの断定ではありません。

**利用者変更**

* **0**：現行Base UI＋Novaからの置換では、呼び出し側を変えない。
* **R**：任意レシピとしてJSXを組み合わせる。
* **N**：後続の独立した設計が必要。
* **—**：提供しない。

「再現／省略」では、外観と操作・motionを区別しています。

## 4.1 アクション

| M3／M3E・E差分                                             | ベース → 公開名                             | 実装方法     | 再現する範囲／省略する範囲                             | 利用者変更・主なリスク                      | 時期・判断理由                         |
| ------------------------------------------------------ | ------------------------------------- | -------- | ----------------------------------------- | -------------------------------- | ------------------------------- |
| Common buttons：filled／tonal／outlined／text／elevated【更新】 | Button → `Button`                     | スタイル変更   | 色役割・pill。操作は現行維持／M3の全サイズ・elevated専用APIは省略 | **0**。背景上書き、角丸、icon間隔            | **初期**。移行効果が大きい                 |
| Icon buttons【更新】                                       | Buttonのicon sizes → `Button`          | スタイル変更   | 丸い形・状態色／M3独自の幅体系は省略                       | **0**。小サイズのfocus・操作領域            | **初期**。既存sizeを維持                |
| Toggle buttons／Icon toggle buttons【更新】                 | Toggle → `Toggle`                     | スタイル変更   | pressedのtonal表現／独自press状態は追加しない           | **0**。pressedと一時的押下の混同           | **初期**。既存状態を利用                  |
| Segmented buttons【継続】                                  | ToggleGroup → `ToggleGroup`           | スタイル＋レシピ | 接続形状・選択表示／Materialのサイズ体系は省略               | **0／R**。配列値、`multiple`、`spacing` | **初期**。フォーム回答はRadioGroup等を使い分ける |
| Expressive Button Group【追加】                            | ButtonGroup → `ButtonGroup`           | スタイル変更   | 外周形状・区切り／隣接要素の伸縮は省略                       | **0**。子要素セレクタ、境界のfocus           | **初期・簡略版**。共有状態を増やさない           |
| Split button【追加】                                       | ButtonGroup＋Button＋DropdownMenu → 既存名 | 合成レシピ    | 主操作と補助操作／連動shape motionは省略                | **R**。二つの操作の名前・focus             | **後続**。基本部品のAPIは増やさない           |
| FAB【更新】                                                | 直接対応なし。Buttonで構成 → `Button`           | レシピ      | 浮いたsurface・形状／自動配置・OS inset連携は省略          | **R**。画面との重なり、専用寸法               | **後続**。通常Buttonのsizeを変更しない      |
| Extended FAB【更新】                                       | Button → `Button`                     | レシピ      | icon＋label／スクロールによる自動伸縮は省略                | **R**。label非表示時の意味               | **後続**。アプリのレイアウト責務              |
| FAB Menu【追加】                                           | 直接対応なし。Button＋Popover等を検討             | 合成       | 展開される関連操作／独自の連続変形は省略                      | **N**。menuか通常の操作一覧か              | **後続**。見た目だけでmenu roleにしない      |
| Floating Toolbar【追加】                                   | 直接対応なし                                | 独立レシピ    | 浮いた操作集合／自動collapse・FAB連動は省略               | **N**。toolbarのキー操作・重なり           | **後続**。単なるButtonGroupとは異なる      |

Button Groupの隣接変形は、公式実装でも子の操作情報とレイアウト計算を利用しています。これをCSSで「それらしく見える」だけの実装へ置き換えて同等とは表記しません。

ExpressiveのButton、Split Button、Floating Toolbar等の追加・更新は、公式リリースノートでも追跡できます。([Android Developers][9])

## 4.2 入力・フォーム・選択

| M3／M3E・E差分                        | ベース → 公開名                          | 実装方法             | 再現する範囲／省略する範囲                                      | 利用者変更・主なリスク                        | 時期・判断理由                       |
| --------------------------------- | ---------------------------------- | ---------------- | -------------------------------------------------- | ---------------------------------- | ----------------------------- |
| Outlined TextField【継続】            | Input／Textarea＋Field／Label → 既存名   | スタイル変更           | 境界・角丸・error色／floating label・notchは省略               | **0**。label、autofill、validation    | **初期**。Inputを複合TextFieldに変えない |
| Filled TextField【継続】              | 直接一致なし。InputGroup等で構成              | レシピ              | filled surface／Materialの内部label構造は省略               | **R**。placeholderのlabel代用          | **後続**。構造変更を通常Inputへ強制しない     |
| Search bar【継続】                    | InputGroup＋Input → 既存名             | レシピ              | 検索用surface・icon／検索状態管理は追加しない                       | **R**。submit、検索操作名                 | **初期レシピ**。通常の検索フォームとして扱う      |
| Expanded search／Search view【更新】   | Combobox、Dialog等を用途別に選択            | 合成               | 候補選択または検索領域／Androidの画面遷移は省略                        | **R**。comboboxと検索結果ページの混同          | **後続**。操作モデルを先に決める            |
| Checkbox【継続】                      | Checkbox → `Checkbox`              | スタイル変更           | checked・indeterminate・errorの識別／独自の図形morphは省略       | **0**。送信値、Label、reset              | **初期**。フォーム機能を維持              |
| Radio buttons【継続】                 | RadioGroup → `RadioGroup*`         | スタイル変更           | 選択色・輪郭／独自選択状態は追加しない                                | **0**。矢印キー、group名                  | **初期**。排他的選択を維持               |
| Switch【継続】                        | Switch → `Switch`                  | スタイル変更           | track／thumbの色役割／M3の正確な寸法・thumb iconは省略             | **0**。移動量、form、disabled            | **初期**。既存の幾何を保持               |
| Slider／Range slider【更新】           | Slider → `Slider`                  | スタイル変更           | active／inactive色・focus／wavy track、stop、値吹き出しは省略    | **0**。scalar／array、thumb数、RTL      | **初期**。後述の受入試験を必須とする          |
| Assist chip【継続】                   | Button → `Button`                  | レシピ              | 小さなアクション／専用Chip stateは作らない                         | **R**。Badgeへの誤置換                   | **後続レシピ**。操作として扱う             |
| Suggestion chip【継続】               | Button → `Button`                  | レシピ              | 推奨操作の表現／提案生成処理は対象外                                 | **R**。入力更新の責務                      | **後続レシピ**。状態をアプリに残す           |
| Filter chip【継続】                   | Toggle／ToggleGroup、フォーム用途はCheckbox | レシピ              | 選択表示／用途を無視した一律toggle化はしない                          | **R**。フォーム選択との意味差                  | **初期レシピ**。既存の選択部品を使用          |
| Input chip【継続】                    | ComboboxChips／ComboboxChip → 同名    | スタイル＋合成          | 複数選択入力のchipと削除／汎用token編集全般は対象外                     | **0／R**。削除後focus、入力との連携            | **初期**。現行Comboboxが既に持つ機能を使う   |
| Menus【更新】                         | DropdownMenu → `DropdownMenu*`     | スタイル変更           | surface・highlight・checked／Material独自の複雑なgroup変形は省略 | **0**。menuitem種別、submenu、typeahead | **初期**。既存のARIA意味を保持           |
| Exposed dropdown相当の選択入力【継続】       | Select → `Select*`                 | スタイル変更           | fieldとpopupの統一／Menuへの変換はしない                        | **0**。値型、複数選択、配置                   | **初期**。Base UIのRootを保持        |
| 候補付き入力【継続する入力用途】                  | Combobox → `Combobox*`             | スタイル変更           | field・候補・chipの一貫性／Command＋Popoverへ戻さない             | **0**。IME、検索、collection、focus      | **初期**。現行の直接対応を利用             |
| Date picker／Date range picker【継続】 | Calendar＋Popover／Dialog → 既存名      | スタイル＋レシピ         | 日付・範囲色／Materialのheader・確定手順の強制は省略                  | **R**。locale、日付型、確定時点              | **後続**。DayPickerのモデルを維持       |
| Time picker【更新】                   | M3のdial／scroll版は直接対応なし             | native time入力例のみ | 通常入力の外観／Material専用時刻pickerは実装しない                   | **—**。ブラウザ差                        | **対象外**。別の操作設計が必要             |

特に改訂点はInput chipです。現行Comboboxには、`ComboboxChips`、`ComboboxChip`、削除部品との合成が既にあります。**これを利用できる範囲では、新しいChipコンポーネント群やProviderを作りません。**

ただし、任意の単語を入力して追加するタグエディターや、独立したentity chipすべてが、この構成で自動的に実現できるとは扱いません。

## 4.3 ナビゲーション

| M3／M3E・E差分                    | ベース → 公開名             | 実装方法   | 再現する範囲／省略する範囲                                | 利用者変更・主なリスク                          | 時期・判断理由                   |
| ----------------------------- | --------------------- | ------ | -------------------------------------------- | ------------------------------------ | ------------------------- |
| Top app bar【更新】               | 直接対応なし。header＋Button等 | block  | surface・見出し・操作配置／自動collapseは省略               | **R**。sticky、見出し構造                   | **後続**。画面レイアウトとして設計       |
| Bottom app bar【更新系統あり】        | 直接対応なし。操作集合として構成      | block  | 下部操作のまとまり／FAB・OS inset自動連携は省略                | **R**。内容の遮蔽                          | **後続**。Navigation Barとは分離 |
| Navigation bar【更新系統あり】        | 直接対応なし。nav＋link       | レシピ    | 選択先のpill、icon＋label／Tabsへの自動変換はしない           | **R**。`aria-current`と`aria-selected` | **後続**。遷移にはlinkを使用        |
| Navigation rail／Wide rail【更新】 | Sidebar等を素材に使用        | レシピ    | 縦方向の目的地一覧／全展開モード・自動適応は省略                     | **R**。折りたたみ・ラベル                      | **後続**。Sidebarとの同一視を避ける   |
| Navigation drawer【継続】         | Sidebar／Sheet → 既存名   | レシピ    | persistent／modalなナビ／gesture Drawerへの一律対応はしない | **R**。modal focus、route変更            | **後続**。役割で選ぶ              |
| Primary／Secondary tabs【継続】    | Tabs → `Tabs*`        | スタイル変更 | 選択indicator・色／自動swipe・ページ遷移は追加しない            | **0**。panelとの関連                      | **初期**。in-page切替を維持       |

**Navigation Menu、Tabs、Sidebar、Sheetは相互に交換可能な部品ではありません。** Material側のナビゲーション分類を起点にしつつ、Web上の遷移、panel切替、modal表示という違いで対応を決めます。Materialの公式一覧でも、これらのナビゲーションは別項目として整理されています。([Android Developers][5])

## 4.4 包含・レイアウト

| M3／M3E・E差分                         | ベース → 公開名                    | 実装方法    | 再現する範囲／省略する範囲                            | 利用者変更・主なリスク                    | 時期・判断理由                        |
| ---------------------------------- | ---------------------------- | ------- | ---------------------------------------- | ------------------------------ | ------------------------------ |
| Cards：filled／outlined／elevated【継続】 | Card → `Card*`               | スタイル変更  | surface・角丸／全体clickや新variantは追加しない        | **0**。`size`、footer、画像、padding | **初期**。Novaの内部レイアウトを維持         |
| Dividers【継続】                       | Separator → `Separator`      | スタイル変更  | 境界色／Material固有のinsetは強制しない               | **0**。orientation・装飾扱い         | **初期**。寸法前提を維持                 |
| Lists／Segmented lists【更新】          | Item系、native list等           | レシピ     | 行surface・group形状／自動選択・swipeは追加しない        | **R**。list／listbox／menuの混同     | **後続**。内容と操作の意味を分離             |
| Carousel【継続・拡張あり】                  | Carousel／Embla → `Carousel*` | スタイル変更  | 画像shape・操作ボタン／Materialのmask・keyline配置は省略 | **0**。item幅、API、スクロール          | **後続**。Emblaを維持                |
| Modal bottom sheet【継続】             | Base UI版Drawer → `Drawer*`   | スタイル変更  | 上辺shape・surface／Materialのgesture物理は再現しない | **0**。snap、nested、IME、swipe    | **後続**。実機での操作検証が必要             |
| Standard bottom sheet【継続】          | 直接対応なし。非modal panelとして構成     | レシピ     | panel表現／modal Drawerの無条件流用はしない           | **R**。背景操作・focus               | **後続**。modalかどうかを優先            |
| Side sheets【継続】                    | Sheet → `Sheet*`             | スタイル変更  | surface・外側shape／Material寸法は強制しない         | **0**。方向、focus、overflow        | **初期**。現行の操作構造を維持              |
| Scaffold／Adaptive layout           | 直接対応なし                       | アプリ側の責務 | 部品の組み合わせ例のみ／汎用Scaffold APIは作らない          | **—**。route・viewport・inset     | **対象外**。コンポーネントregistryの範囲を超える |

現行Drawerは、Base UI Drawerに加え、snap point、swipe、nested表示等に関係するCSS変数・Contextを持ちます。**「見た目だけだからtransformを自由に変えてよい」とは扱いません。**

## 4.5 フィードバック・オーバーレイ

| M3／M3E・E差分              | ベース → 公開名                                      | 実装方法      | 再現する範囲／省略する範囲                                 | 利用者変更・主なリスク                           | 時期・判断理由               |
| ----------------------- | ---------------------------------------------- | --------- | --------------------------------------------- | ------------------------------------- | --------------------- |
| Badges【継続】              | Badge → `Badge`                                | スタイル＋配置例  | 小さな情報表示／操作Chipや自動通知配置へ拡張しない                   | **0／R**。重複読み上げ、意味の混同                  | **初期**。情報表示として維持      |
| Snackbar【継続】            | **Base UI版Toast** → `Toaster`／`toast`／`Toast*` | スタイル変更    | message surface・action／単一表示・時間・queueの強制変更はしない | **0**。manager、live region、swipe、stack | **初期**。現行通知基盤へ合わせる    |
| Linear progress【更新】     | Progress → `Progress*`                         | スタイル変更    | 色・端形状・進捗表示／wave・stopの完全再現は省略                  | **0**。値、ARIA、Label、Value              | **初期**。既存の複合APIを保持    |
| Circular progress【更新】   | 直接対応なし                                         | 独立部品を後続検討 | —／Spinnerを進捗率表示として扱わない                        | **N**。進捗値の意味                          | **後続**。不定と確定を区別       |
| Loading Indicator【追加】   | Spinnerは代替表示 → `Spinner`                       | スタイル調整    | 処理中の表示／図形間morphは省略                            | **0**。reduced motion、読み上げ             | **初期は代替**。専用morphは後続  |
| Basic dialog【継続】        | Dialog → `Dialog*`                             | スタイル変更    | surface・shape・簡略入退場／Material専用配置は強制しない        | **0**。Portal、focus、再開閉                | **初期**。現行状態を維持        |
| 確認・警告dialog【継続】         | AlertDialog → `AlertDialog*`                   | スタイル変更    | 強調・操作の区別／通常Dialogへ統合しない                       | **0**。dismiss可否・focus                 | **初期**。操作意味を保つ        |
| Full-screen dialog【継続】  | Dialog → 既存名のレシピ                               | 寸法を明示する合成 | 大きな作業領域／自動全画面化はしない                            | **R**。viewport、IME、閉じる操作              | **後続**。通常Dialogの寸法を守る |
| Plain tooltip【継続】       | Tooltip → `Tooltip*`                           | スタイル変更    | 色・shape／独自long pressは追加しない                    | **0**。表示契機・Portal                     | **初期**。既存のtriggerを利用  |
| Rich tooltip／操作付き説明【継続】 | 内容に応じTooltipまたはPopover                         | レシピ       | 説明surface／操作可能な内容を無条件にtooltipへ入れない            | **R**。focus可能性・role                   | **後続**。内容の意味で分離       |
| Pull-to-refresh等        | 直接対応なし                                         | —         | —／プラットフォーム固有gestureは対象外                       | **—**。ブラウザ操作との競合                      | **対象外**。移行目的から外れる     |

現行Toastには、独立manager、Provider、Viewport、stack・swipe用の状態とCSS変数があります。名称をSnackbarへ変えたり、SonnerのAPIへ寄せ直したりせず、そのまま保持します。

### M3に直接対応しないshadcn部品

Accordion、Breadcrumb、Command、DataTable、Pagination、Resizable、ScrollArea等は、無理にMaterial名へ対応させません。初期版では標準部品との混在を認め、必要になったものから同じ外観方針へ合わせます。

---

# 5. トークン、API、状態、motionの具体仕様

## 5.1 命名とvariant

既存部品には、M3用の新しい必須propsを追加しません。

| Button variant | 本仕様での外観上の解釈                  | 維持する意味                   |
| -------------- | ---------------------------- | ------------------------ |
| `default`      | filled系                      | 主要アクション                  |
| `secondary`    | tonal系                       | 補助アクション                  |
| `outline`      | outlined系                    | 境界を持つ操作                  |
| `ghost`        | 低強調の操作                       | 背景を抑えた操作                 |
| `destructive`  | **error系の薄いsurface＋error文字** | 破壊的操作                    |
| `link`         | link風の装飾                     | 見た目のvariant。実際のlink意味とは別 |

**`destructive`を旧New York風の赤い塗り＋白文字へ戻しません。** Novaの基準定義は、薄いdestructive背景とdestructive文字です。これは前案から変更する点です。

`FilledButton`、`TonalButton`、`MaterialInput`等の別名は追加しません。新しい名前を公開するのは、既存部品と構造・操作モデルが本当に異なる場合に限ります。

## 5.2 Novaの寸法を維持する

Buttonの基準は次のとおりです。

| size      | Novaの基準クラス |
| --------- | ---------- |
| `xs`      | `h-6`      |
| `sm`      | `h-7`      |
| `default` | `h-8`      |
| `lg`      | `h-9`      |
| `icon-xs` | `size-6`   |
| `icon-sm` | `size-7`   |
| `icon`    | `size-8`   |
| `icon-lg` | `size-9`   |

padding、gap、文字サイズ、`data-icon="inline-start"`／`inline-end` に応じた余白も基準版から維持します。**`sm`という同じ名前だから旧New Yorkと同じ寸法、とは扱いません。**

Cardの `--card-spacing`、小サイズ、footer、画像に関する構造的なスタイルも保持します。shapeを変えるときは、外周だけでなく画像・footer側との整合を確認します。

## 5.3 色トークン

**標準のshadcn変数を第一のカスタマイズ面として維持します。**

| 標準変数                               | Material的な役割との対応方針                                  |
| ---------------------------------- | --------------------------------------------------- |
| `background`／`foreground`          | surface／on-surface                                  |
| `card`／`card-foreground`           | 低い階層のcontainer surface                              |
| `popover`／`popover-foreground`     | popup・overlay用のcontainer surface                    |
| `primary`／`primary-foreground`     | primary／on-primary                                  |
| `secondary`／`secondary-foreground` | **secondary-container系**。Materialのsecondaryそのものではない |
| `accent`／`accent-foreground`       | highlight・選択surface。全用途で一つのMaterial役割へ固定しない         |
| `muted`／`muted-foreground`         | 補助surface／補助文字                                      |
| `border`                           | outline-variantに近い境界                                |
| `input`                            | 既存入力styleの用途を維持。outlineへ単純変換しない                     |
| `ring`                             | Webのfocus indicator                                 |
| `destructive`                      | error系                                              |
| `chart-*`／`sidebar-*`              | 初期版では変更しない                                          |

この対応は、本仕様の翻案です。Materialには、primaryとprimary-container、複数のsurface、inverse等の独立した役割がありますが、**それらをすべて公開トークンへ増設しません。**

既存テーマで `card` と `popover` が同色なら、そのまま同色です。ブランド保持のために、Material標準パレットへの自動変換やseed color生成は行いません。

## 5.4 最小限の追加トークン

以下は**提案するCSSカスタマイズAPI**です。

| 変数                     |                     fallback | 用途                 |
| ---------------------- | ---------------------------: | ------------------ |
| `--m3e-radius-control` |                     `9999px` | Button等の外形         |
| `--m3e-radius-field`   |                    `0.75rem` | Input、入力面          |
| `--m3e-radius-surface` |                       `1rem` | Card等              |
| `--m3e-radius-popup`   |                    `0.75rem` | Menu、Popover       |
| `--m3e-radius-dialog`  |                    `1.75rem` | Dialog、対象となるSheet角 |
| `--m3e-radius-item`    |                     `0.5rem` | Menu item等         |
| `--m3e-duration-state` |                      `120ms` | 色・境界の変化            |
| `--m3e-duration-enter` |                      `200ms` | 単純なpopupの入場        |
| `--m3e-duration-exit`  |                      `150ms` | 単純なpopupの退場        |
| `--m3e-ease-effects`   | `cubic-bezier(0.2, 0, 0, 1)` | 色・opacity          |
| `--m3e-ease-spatial`   | `cubic-bezier(0.2, 0, 0, 1)` | 小さなscale・shape変化   |
| `--m3e-state-hover`    |                         `8%` | 背景混合の基準            |
| `--m3e-state-pressed`  |                        `10%` | 背景混合の基準            |

これらの数値は**本registryの採用値**です。M3E公式値の完全な転記ではありません。

各部品は、変数が未定義でもfallbackで表示できるようにします。そのため、**Button一つを導入するために共通テーマCSSのimportを必須にしません。**

共通調整したい利用者だけが、任意の `m3e/theme.css` または既存CSSへ変数を記述します。

### グローバルに変更しないもの

`--radius`、`--spacing`、標準の色変数、font family、見出し全体のタイプスケール、`body`の文字サイズは変更しません。

また、標準色を `:root` 上で別変数へ大量にalias化せず、**部品が使う場所で標準変数を参照**します。局所テーマやdark modeの参照関係を複雑にしないためです。

## 5.5 className・render・ref

Base UIの `render` は、React要素と関数による合成を提供します。合成先は受け取ったpropsとrefを適切に渡す必要があります。M3E版は、この経路へ独自のイベント・ref合成を重ねません。([Base UI][10])

`className`については、次を受入条件にします。

| ケース                          | 仕様                                   |
| ---------------------------- | ------------------------------------ |
| 文字列className                 | 通常のTailwind編集を維持                     |
| Base UI由来の関数classNameを公開する部品 | stateを受け取った結果と既定クラスを統合する             |
| InputのようにラッパーがHTML型を公開する部品   | その公開型を維持し、独自に関数APIを追加しない             |
| `style`の関数形式                 | 公開されている部品では保持。内部styleと衝突するものは個別検証    |
| `buttonVariants`             | native link等を装飾する文字列生成helperとして維持    |
| `bg-*`だけの変更                  | hover色まで自動生成し直すとは約束しない               |
| 内部子要素                        | rootのclassNameだけで全styleを操作できるとは約束しない |

**要検証：** 確認したButtonソースは、Base UIのPropsを受け取りつつ、`className`をCVA／`cn`へ直接渡しています。関数形式を正しく評価する経路は、そのソースだけでは確認できません。M3E版では型を黙って狭めず、必要なら**新しい状態を持たない小さな合成処理**で補正し、独立した変更として記録します。 ([Base UI][7])

## 5.6 状態とmotion

| 項目                | 決定             | 実装・追加負担                            | 判断理由                         |
| ----------------- | -------------- | ---------------------------------- | ---------------------------- |
| hover             | **採用**         | CSSと既存highlight状態。追加stateなし        | 低負担で反応を示せる                   |
| focus-visible     | **採用・必須**      | Novaのfocus表示を起点に、コントラストを検証         | 装飾より操作の識別を優先                 |
| pressed           | **簡略化**        | nativeの`:active`、または該当primitiveの状態 | 通常Buttonに存在しない属性を仮定しない       |
| selected／checked  | **採用**         | 既存状態を参照                            | 見た目専用の選択stateを作らない           |
| disabled          | **採用**         | primitiveの無効化と既存propsを維持           | `focusableWhenDisabled`を壊さない |
| state layer       | **背景色混合で近似**   | 汎用overlay DOMは追加しない                | 合成・clip・上書きの衝突を抑える           |
| ripple            | **初期版では不採用**   | 追加イベント・描画DOMなし                     | 見た目に対して侵入範囲が大きい              |
| 単体shape morph     | **任意レシピのみ**    | 既存Tailwindで角丸を遷移                   | 通常の角丸上書きを複雑にしない              |
| 隣接Button Groupの変形 | **延期**         | 初期版に幅計算・共有状態なし                     | レイアウトへの影響が大きい                |
| Dialog等の入退場       | **簡略化して採用**    | Base UIのpresenceを使ったCSS transition | 独自のマウント制御を追加しない              |
| spring            | **再現しない**      | easingによる近似                        | 中断速度等まで同等とは言えない              |
| reduced motion    | **必須**         | 不要な時間的変化を抑える                       | 配置や操作機能は残す                   |
| Loading Indicator | **専用morphは延期** | Spinnerを代替表示として使用                  | 新しい図形変形依存を増やさない              |
| Progress          | **採用**         | Base UIの値・ARIA処理を利用                | 独自の進捗計算をしない                  |

### PopupはBase UIの入退場属性に従う

単純なDialog、Popover、Tooltip等には、`data-starting-style`／`data-ending-style` を使うCSS transitionを優先します。Base UIの公式資料でも、中断時の滑らかさを理由にtransitionを推奨しています。([Base UI][11])

ただし、**Selectの選択項目をtriggerへ合わせるモードでは、基準版のアニメーション抑止を維持**します。

### reduced motionで配置を壊さない

特にToastとDrawerでは、transformが装飾ではなく配置・stack・swipeにも使われています。

したがって、次は禁止します。

```css
/* 採用しない例 */
@media (prefers-reduced-motion: reduce) {
  [data-slot] {
    transform: none !important;
  }
}
```

動きを減らす場合も、最終的な配置計算、swipe中の追従、表示・非表示の判定は保全します。ToastやDrawerの実装にある配置用変数・transformを、共通motion resetで消しません。

## 5.7 Portalと局所テーマ

推奨する通常構成は、`html`等にアプリ全体の色変数とdark状態を設定する方式です。

局所テーマは次の契約にします。

| ケース                        | 扱い                                |
| -------------------------- | --------------------------------- |
| 通常DOM内の局所テーマ               | 祖先のCSS変数を利用                       |
| bodyへPortalされるContent      | 同じテーマclass／変数をContent側へ明示         |
| そのContentからさらに別Portalを開く場合 | 次のPortal側にも明示                     |
| 局所テーマの自動検出・複製              | 実装しない                             |
| 独自ThemeProvider            | 追加しない                             |
| Portal先の変更                 | 基準版が公開しているAPIだけを使う。なければ所有ソースの明示編集 |

`DialogContent`は内部でPortalを作りますが、公開propsはPopup由来です。**`DialogPortal`がcontainerを扱えることと、`DialogContent`へcontainerを渡せることを混同しません。**

---

# 6. 採否判断ルール

| 判断対象          | 採用条件                                | 具体例                                    |
| ------------- | ----------------------------------- | -------------------------------------- |
| CSSだけの変更      | 操作・値・focus・意味を変えず、コントラストと操作領域を検証できる | Buttonの角丸と状態色                          |
| 内部DOMの追加      | 合成、ref、CSSセレクタへの影響を明示し、既存コードを壊さない   | 装飾要素を足す場合も個別審査                         |
| 新しいprops      | 既存props・classNameで表せない意図があり、既定挙動が不変 | 全部品への`expressive`は不要なので追加しない           |
| 新しい名前         | 構造または操作モデルが本当に異なる                   | 独立したtoken editor等                      |
| 追加依存          | 重要な機能が既存基盤では実現できず、任意導入へ隔離できる        | rippleだけのための全体motion依存は不可              |
| Provider・共有状態 | 機能上必要で、既存の状態と重複しない                  | 既存ToastProviderは保持。M3EThemeProviderは不要 |
| M3E動作の省略      | 上位の互換性・正常動作に衝突する                    | 隣接Buttonの幅変形                           |
| 別部品への分離       | 必須の子構造・状態・イベント・ARIA意味が変わる           | floating TextField                     |
| 寸法の維持         | 既存部品の置換として提供する                      | ButtonはNovaの`h-8`                      |
| M3寸法の採用       | 新規レシピで、レイアウト変更が明示される                | FABレシピ                                 |
| Webの慣習を優先     | link、form、keyboard、focusに関わる        | ページ遷移はnative link                      |
| 上流の不具合修正      | 問題を特定し、外観変更と分離して説明できる               | Sliderのscalar入力検証後の最小修正                |

**「CSSなので安全」「Base UIなのでアクセシビリティが保証される」は、採用理由にしません。** 変更した範囲に応じて確認します。

---

# 7. 移行前後のコード例

以下は静的検討用です。記載する通常APIは、現行Base UI版shadcnを基準としています。

## 7.1 Button

### 移行前

```tsx
import { Button } from "@/components/ui/button"

<Button
  type="button"
  variant="secondary"
  size="sm"
  className="h-9 rounded-lg px-5"
  onClick={saveDraft}
>
  下書きを保存
</Button>
```

### 移行後

```tsx
import { Button } from "@/components/ui/button"

<Button
  type="button"
  variant="secondary"
  size="sm"
  className="h-9 rounded-lg px-5"
  onClick={saveDraft}
>
  下書きを保存
</Button>
```

**コード変更なしです。** `secondary`を`tonal`に変えず、利用者の寸法・角丸指定を維持します。

要検証：`cn`による既定クラスと利用者クラスの競合解決。

## 7.2 Label・Input・エラー表示のあるフォーム

現行のField構成を使った例です。**移行前・移行後で同じコードを使います。**

```tsx
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field data-invalid={Boolean(error)}>
  <FieldLabel htmlFor="email">メールアドレス</FieldLabel>

  <Input
    id="email"
    name="email"
    type="email"
    autoComplete="email"
    required
    value={email}
    onChange={(event) => setEmail(event.target.value)}
    aria-invalid={Boolean(error)}
    aria-describedby={
      error ? "email-help email-error" : "email-help"
    }
  />

  <FieldDescription id="email-help">
    通知の送信先に使用します。
  </FieldDescription>

  {error && (
    <FieldError id="email-error">
      {error}
    </FieldError>
  )}
</Field>
```

単独の `Label`＋`Input` を使っている場合も、その構成を維持できます。Fieldへの移行をM3E導入の必須条件にはしません。

**変わらないこと：** `onChange`の引数、controlled状態、name、送信値、label・説明・errorの関連付け。

**要検証：** IME、autofill、required、フォーム送信・reset、エラーの読み上げ。

## 7.3 controlledなDialog

**移行前・移行後で同じコードです。**

```tsx
const [open, setOpen] = React.useState(false)

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger render={<Button variant="outline" />}>
    設定を開く
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>通知設定</DialogTitle>
      <DialogDescription>
        通知の受け取り方を変更します。
      </DialogDescription>
    </DialogHeader>

    <NotificationSettings />

    <DialogFooter>
      <DialogClose render={<Button />}>
        完了
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

`render`による合成を維持し、motionのための追加stateや`AnimatePresence`を要求しません。

利用者が `onOpenChange` の追加情報を使っている場合も、M3Eラッパーがそれを捨てない契約です。Base UI由来のイベントとfocus設定を、Radixの同名に近い設定へ翻訳しません。([Base UI][12])

## 7.4 寸法指定のある既存block

現行Base UI版 `dashboard-01` のheaderでは、次のようなSeparatorが使われています。

### 移行前

```tsx
<Separator
  orientation="vertical"
  className="mx-2 h-4 data-vertical:self-auto"
/>
```

### 移行後

```tsx
<Separator
  orientation="vertical"
  className="mx-2 h-4 data-vertical:self-auto"
/>
```

**変更なしです。** `data-vertical`を旧Radix形式へ改名せず、指定高さをMaterialの寸法で上書きしません。

headerの `--header-height` やSidebar側の配置規則も維持します。

## 7.5 ブランドカラーとlight/dark

以下は説明用の既存設定例です。パレットのコントラストを検証済みという意味ではありません。

### 移行前

```css
:root {
  --primary: oklch(0.55 0.16 250);
  --primary-foreground: oklch(0.99 0 0);
  --radius: 0.625rem;
}

.dark {
  --primary: oklch(0.75 0.12 250);
  --primary-foreground: oklch(0.2 0.04 250);
}
```

### 移行後

**同じCSSをそのまま使用します。必須の追記はありません。**

共通shapeを調整するときだけ、次を追加します。

```css
/* 提案トークン。任意のカスタマイズ */
:root {
  --m3e-radius-control: 9999px;
  --m3e-radius-field: 0.875rem;
  --m3e-radius-dialog: 1.75rem;
}
```

既存のdark mode Provider、class切替、ブランド色は変更しません。

## 7.6 旧Radix版のリンクから移行する場合

これは**M3E外観の導入ではなく、その前の基盤移行例**です。

### 旧Radix版

```tsx
<Button asChild variant="outline">
  <a href="/settings">設定</a>
</Button>
```

### 現行Base UI版、および本M3E版

```tsx
import { buttonVariants } from "@/components/ui/button"

<a
  href="/settings"
  className={buttonVariants({ variant: "outline" })}
>
  設定
</a>
```

`<Button render={<a />} nativeButton={false}>` には変換しません。これは現行の公式案内に従う変更です。([shadcn/ui][6])

## 7.7 現行Toast

既に現行Base UI版Toastを使っていれば、移行前後とも同じ呼び出しです。

```tsx
import { toast } from "@/components/ui/toast"

toast.add({
  title: "保存しました",
  description: "変更内容を反映しました。",
  type: "success",
})
```

既存の `Toaster`、manager、Provider構成を維持します。

**Sonnerの `toast(...)` を使うアプリは別の移行です。** M3E Button等を導入しただけで、通知APIまで自動変換しません。([shadcn/ui][13])

---

# 8. registry・導入・更新・ロールバックの仕様

## 8.1 配布物

採用する配布物は、**スタイルが展開された通常のTSX**です。

上流の著者用ソースにある `cn-button` 等のスタイル展開用表現や `IconPlaceholder` を、そのまま利用者の実行環境へ残しません。

初期版では、上流サイト全体の生成基盤をforkして維持するのではなく、**配布するTSXと、その出自・差分を直接管理**します。全スタイル生成器を持つより保守範囲が小さく、利用者も通常のTailwindクラスを編集できます。

## 8.2 namespaceと版固定

namespaceは、提案名として **`@m3e`** を使用します。登録・公開済みという意味ではありません。

以下は仮の配布先です。

```json
{
  "registries": {
    "@m3e": "https://registry.example.com/r/v0.2.0/base-nova/{name}.json"
  }
}
```

同じ版のURLの内容を、後から破壊的に変更しません。

| item            | 配置                          |
| --------------- | --------------------------- |
| `@m3e/button`等  | 既存UI alias下の同名ファイル          |
| `@m3e/theme`    | 任意の共通調整用CSS                 |
| `@m3e/recipe-*` | UI primitiveとは別のレシピ／block配置 |

UI部品のtargetには `@ui/button.tsx` 等を使い、利用者のaliasへ合わせます。現行registry仕様では、このようなtarget placeholderがサポートされています。([shadcn/ui][14])

## 8.3 依存関係

**依存はitem単位で必要なものだけを宣言します。**

Button導入時にToast、Calendar、Carouselの依存まで追加しません。`cn`は、それを使うitemの依存として宣言します。

自registryのButtonに依存するときは、裸の `"button"` を使いません。現行仕様で裸の名前は標準shadcn itemを意味するため、namespaced参照または版固定URLを使用します。([shadcn/ui][14])

Base UIの依存更新が必要な場合は、導入差分で明示します。既存の1.6系から1.8.0へ更新する作業は、M3E styleの置換とは別コミットにします。

## 8.4 新規プロジェクトと既存プロジェクト

### 新規プロジェクト

現行CLIのBase UI＋Novaで初期化してから、必要なM3E itemを追加します。

```bash
npx shadcn@latest init --base base --preset nova
```

このフラグ構成は現行CLIの仕様に基づきます。公開時の再現用手順は、実際に検証したCLIの版へ固定します。([shadcn/ui][4])

### 既存プロジェクト

`init --force` や全体presetの再適用を、部品導入の標準手順にしません。

既存の `components.json` にはnamespace設定だけを追加し、base・style・font・icon・dark modeの設定を黙って書き換えません。

また、registryの設定だけで、既存Radixソースが安全にBase UIへ変換されるとは仮定しません。

## 8.5 導入・差分確認

現行CLIのdry-runとdiffを使います。

```bash
npx shadcn@latest add @m3e/button --dry-run
npx shadcn@latest add @m3e/button --diff
```

通常の導入手順は、次の順序とします。

1. 導入前のソース・設定・lockfileをコミットする。
2. 基盤・スタイル・依存バージョンを確認する。
3. dry-runとdiffで変更対象を確認する。
4. 標準のままのファイルは確認して置換する。
5. 編集済みファイルは三者差分で統合する。
6. 対象部品と、その依存先のfixtureを検証する。

`--overwrite` は標準手順では使わず、置換内容を確認した場合だけ使います。CLIにこれらの確認・上書きオプションがあることと、意味を理解した自動マージができることは別です。([shadcn/ui][4])

## 8.6 混在と段階導入

標準部品との混在を許可します。ただし、影響範囲は次のように説明します。

> **グローバルCSSの影響は抑えられるが、置換した部品をimportしている他の部品への影響は残る。**

例えばCalendarやCarouselはButtonを利用します。Buttonだけを置換しても、その利用箇所の外観は変わり得ます。

同じimportパスを維持した全体置換と、特定画面だけへの完全隔離を同時には約束しません。画面単位で隔離する試験では、別パスへの並行コピーと、その画面のimport変更を許容します。

## 8.7 更新・ロールバック

更新は自動適用しません。各リリースで以下を記録します。

| 記録      | 内容                            |
| ------- | ----------------------------- |
| 出自      | 上流commit、対象ファイル               |
| 検証環境    | Base UI、React、Tailwind、cn、CLI |
| API差分   | export、props、既定値              |
| DOM差分   | slot、状態属性、wrapper             |
| 外観差分    | 色、shape、寸法、motion             |
| 補正パッチ   | 型・動作の不整合を直した場合の理由             |
| 依存差分    | 追加・更新・削除                      |
| 利用者向け注意 | ローカル編集と衝突する箇所                 |

ロールバックでは、TSXだけでなく、追加した任意CSS、import、`components.json`、package manifest、lockfileを同じ変更単位として戻します。

---

# 9. 初期版の範囲と実装順序

## 9.1 初期版の外観変更対象

初期版は、次の**26 registry item**を対象にします。

| 領域         | item                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------- |
| アクション      | `button`、`button-group`、`toggle`、`toggle-group`                                                 |
| 入力・選択      | `input`、`textarea`、`input-group`、`checkbox`、`radio-group`、`switch`、`select`、`combobox`、`slider` |
| surface・切替 | `card`、`badge`、`separator`、`tabs`                                                               |
| overlay    | `dialog`、`alert-dialog`、`popover`、`dropdown-menu`、`tooltip`、`sheet`                             |
| フィードバック    | `progress`、`spinner`、`toast`                                                                    |

`Field`、`Label`等は、変更が不要な限り標準版をそのまま使います。同一内容のforkを増やすためだけのitemは作りません。

初期レシピは、検索入力、segmented control、filter chip、Combobox内のinput chip、任意の単体shape morphに限定します。

## 9.2 実装順序

| 順序 | 作業                                 | 理由                                    |
| -- | ---------------------------------- | ------------------------------------- |
| 1  | 標準Base UI＋Novaを主検証環境で固定            | 基盤更新とM3E変更を分離する                       |
| 2  | export・props・DOM・状態属性の比較fixtureを作る | 互換性の基準を先に定義する                         |
| 3  | Button、Input、Card、追加トークン           | 主要なclassName・shape・ブランド保持を確認          |
| 4  | 入力・選択とInputGroup／Combobox          | フォーム・IME・選択モデルを確認                     |
| 5  | Progress／Sliderの静的懸念を検証            | 誤った補正を入れない                            |
| 6  | Dialog、Popover、Menu、Tooltip、Sheet  | Portal・focus・入退場を確認                   |
| 7  | Toast                              | stack・swipe・manager・reduced motionを確認 |
| 8  | 未移行のCalendar／Carousel／Sidebarとの混在  | 間接的な回帰を検出                             |
| 9  | registry導入・再導入・更新・rollback         | 配布経路まで含めて受け入れる                        |

後続は、Calendar／Date Picker、Sidebar・ナビゲーションレシピ、Drawer、FAB・Split Button、高度なmotionの順とします。

---

# 10. 未確認事項と、実装時に行う検証

## 10.1 今回の静的読解で見つかった重点事項

### A. Base UI 1.8.0との組み合わせ

上流のdocsアプリ指定は1.6.0です。まず標準Base UI＋Novaを1.8.0で動かし、同じ環境でM3E版を比較します。

**最小試験：** Button、Dialog、Select、Combobox、Toast、フォーム送信の代表fixture。
**合格条件：** 基盤更新由来の差分が分離・記録されていること。

### B. 関数className

Base UIのPropsを受け付けるラッパーでも、内部のCVA／`cn`経路で関数が正しく処理されるかは別です。

**最小試験：** disabled等のstateを参照する関数classNameと、通常文字列classNameを比較。
**合格条件：** 宣言されている型の利用方法で、既定クラスと利用者クラスが両立すること。

### C. Sliderのscalar値とthumb数

確認したSliderは、`value`と`defaultValue`が配列でない場合、thumb数を導出する内部配列に `[min, max]` を使います。したがって、**scalarを渡した場合にも二つのThumb JSXを生成する経路が静的に見えます**。最終DOMやprimitive側の扱いは未確認です。

**最小試験：** `value={40}`、`value={[40]}`、`value={[20, 80]}`、各uncontrolled版。
**合格条件：** scalarは一つ、rangeは対応数のthumbとなり、イベントの値型を保持すること。

必要な修正はthumb数の導出へ限定し、scalarを勝手に配列APIへ変換しません。外観変更とは別の補正として記録します。

### D. 生成・インストール後のコード

著者用ソースとNova CSSは確認しましたが、CLI処理後の成果物は未確認です。

**最小試験：** 一時プロジェクトへButton、Dialog、Comboboxを導入。
**合格条件：** 未解決の`IconPlaceholder`・内部registry import・スタイル展開用表現が残らず、通常のTSXとして編集・ビルドできること。

## 10.2 共通の受入試験

| 対象                 | 最小限の検証                                     | 合格条件                  |
| ------------------ | ------------------------------------------ | --------------------- |
| 型互換                | 標準版fixtureをM3E版へ差し替えて型チェック                 | 不要な呼び出し変更がない          |
| `render`・ref       | native button、独自button、複数triggerの合成        | refとイベントが失われない        |
| リンク                | native anchor／router Link＋buttonVariants   | linkとしての操作・意味を維持      |
| submit             | 明示的submit、通常button、Enter、submitter         | 基準版と同じフォーム動作          |
| 入力                 | controlled／uncontrolled、IME、autofill、reset | 値消失・入力中断がない           |
| Field              | label、description、error、disabled           | 関連付けと読み上げが維持される       |
| Select／Combobox    | 単一・複数、検索、削除、keyboard                       | 値・focus・表示が一致         |
| focusable disabled | loading中のButton                            | focus維持と無効化が両立        |
| Dialog等            | Tab、Escape、外側操作、再開閉、focus復帰                | focusが迷子にならない         |
| Portalテーマ          | global／local／nested portal                 | 宣言した適用範囲どおり           |
| Progress           | 0、途中、完了、不定、独自max                           | 表示とアクセシビリティ上の値が一致     |
| Toast              | 追加・更新・action・close・複数・swipe                | managerと通知動作が維持される    |
| reduced motion     | popup、Spinner、Toast                        | 不要な動きが減り、配置・表示判定は壊れない |
| className          | サイズ、角丸、背景、hover、dark、任意値                   | 同一条件の利用者指定が有効         |
| 視認性                | light/dark、error、focus、selected、強制色        | 状態を識別できる              |
| レイアウト              | 長い日本語・英語、zoom、狭いviewport                   | 内容・操作・focus表示が欠けない    |
| 混在                 | 標準Calendar、Carousel、Sidebar、dashboard      | 間接的な回帰がない             |
| CLI                | 新規・既存・編集済みファイルへの導入                         | 意図しない上書きがない           |
| rollback           | 導入差分を戻す                                    | ソース・設定・依存が復元される       |

**「互換性検証済み」と表記するのは、これらを実施してからです。** 現時点の成果物は、その受入条件まで定めた仕様案です。

---

# 11. 不採用とした選択肢と理由

| 不採用案                            | 理由                          |
| ------------------------------- | --------------------------- |
| 旧Radix互換を中心に据え続ける               | 今回指定された現行推奨との互換を満たさない       |
| `asChild`と`render`を両方受ける独自shim  | API・イベント・refの保守が増える         |
| すべてのリンクをButtonの`render`へ変換      | linkの意味を失うため                |
| Base UIの全propsを全shadcn部品へ公開     | ラッパーが意図している公開面を超える          |
| shadcn FieldをBase UI Fieldへ置換   | フォームの構成・関連付けが変わる            |
| 現行ComboboxをCommand＋Popoverへ戻す   | 既にある入力・選択・chip操作を再実装することになる |
| ToastをSonner前提へ戻す               | 現行の部品構成・managerと一致しない       |
| 旧Progressの修正を流用する               | 現行版は既にRootへvalueを渡している      |
| Novaのsize名に旧New York寸法を当てる      | 同名でも寸法が異なり、blocks互換性を失う     |
| Materialの寸法を標準sizeへ強制           | 外観導入がレイアウト移行になる             |
| グローバルCSSで全`data-slot`を一括着せ替え    | 未移行部品・他registryへの影響が大きい     |
| 共通テーマCSSを必須にする                  | 単体導入に不要な初期設定を増やす            |
| 標準色変数をMaterial paletteへ自動置換     | 既存ブランド・未移行部品まで変わる           |
| 新しいThemeProvider                | CSSで扱える設定へReact状態を持ち込む      |
| 既存ProviderやContextの一律撤去         | ToastやToggleGroup等の正常動作を壊す  |
| ripple・連動変形・springを初期必須にする      | 移行・保守コストに対して優先度が低い          |
| reduced motionでtransformを一括削除   | Toast・Drawer等の配置まで失われる      |
| 複数基盤・全プリセットを初期対応                | 検証範囲が広がり、互換契約が曖昧になる         |
| npm runtime版・swizzle・独自CLIの同時提供 | 初期の配布・更新経路が不必要に増える          |

---

## 採用する一案

**現行shadcn Base UI＋NovaをAPI・構造・寸法の基準とし、Base UI 1.8.0を主検証対象にする、26項目のソースレジストリ**とします。

`render`、`eventDetails`、現行Combobox／Toast／Progress、`cn`をそのまま尊重し、主な変更をshape、surface、状態色、簡略motionへ限定します。共通テーマは任意、M3E専用Providerは不要とします。

**旧Radixからの基盤移行は別工程、本レジストリは現行Base UI版からの低負担な外観移行を担当する**——これを改訂版の中心契約とします。

[1]: https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default "https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default"
[2]: https://ui.shadcn.com/docs/changelog "https://ui.shadcn.com/docs/changelog"
[3]: https://base-ui.com/react/overview/releases "Releases · Base UI"
[4]: https://ui.shadcn.com/docs/cli "https://ui.shadcn.com/docs/cli"
[5]: https://developer.android.com/develop/ui/compose/components "https://developer.android.com/develop/ui/compose/components"
[6]: https://ui.shadcn.com/docs/components/base/button "Button - shadcn/ui"
[7]: https://base-ui.com/react/components/button "https://base-ui.com/react/components/button"
[8]: https://base-ui.com/react/components/toggle-group "https://base-ui.com/react/components/toggle-group"
[9]: https://developer.android.com/jetpack/androidx/releases/compose-material3 "https://developer.android.com/jetpack/androidx/releases/compose-material3"
[10]: https://base-ui.com/react/handbook/composition "https://base-ui.com/react/handbook/composition"
[11]: https://base-ui.com/react/handbook/animation "https://base-ui.com/react/handbook/animation"
[12]: https://base-ui.com/react/components/dialog "https://base-ui.com/react/components/dialog"
[13]: https://ui.shadcn.com/docs/components/base/toast "https://ui.shadcn.com/docs/components/base/toast"
[14]: https://ui.shadcn.com/docs/registry/registry-item-json "https://ui.shadcn.com/docs/registry/registry-item-json"

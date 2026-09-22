# 互換性と上流からの補正

基準はshadcn/ui `98a1fe67b439324ddc857f47fbdce056600a4329` の `apps/v4/registry/bases/base/ui/` と `style-nova.css`。全26 itemで公開exportを維持し、React部品のpropsの双方向代入互換を型チェックしています。型の一致は全動作の同一性を証明するものではありません。

## 外観変更

標準の色変数、CVAのvariant/size名、padding、gap、文字サイズを保持しています。丸角は `--m3e-radius-*` のfallback付きクラスに変更。Buttonのhover/pressedは既存primaryとforegroundの色混合、Tabsの非選択文字色はmuted-foregroundを使用します。Dialog/Popover/Tooltipはpresence属性によるopacity/scale遷移を利用します。Toastのtransformとswipe用変数は残し、reduced motionでは時間的遷移だけを止めます。

Cardのspacing、小サイズ、画像、footerに関するクラスは残しています。ButtonGroup／ToggleGroupでは接続端の角丸だけを調整し、子の幅を連動変更しません。Sheetは画面端ではなく内側の角を丸めます。

## 動作・アクセシビリティ補正（外観と分離）

| 補正 | 観測／根拠 | 変更範囲 |
| --- | --- | --- |
| 関数className | 上流は関数をcn/CVAへ直接渡している。型では許可されるがstateによるクラスが適用されない | primitiveのstateを受け取る関数内でcn/CVAを実行。新規stateなし |
| ComboboxInputの関数className | 公開型はInput PropsだがclassName適用先はnative div系のInputGroup | Inputのrenderで得た実stateを外側のInputGroupで評価。useRenderでinputのprops/refと利用者renderを合成。DOMの外側group→input＋addon構造は保持。state属性はprimitive提供分のみ |
| Slider scalarのthumb数 | 上流のnumber入力で2 thumbを生成する経路 | numberなら1個、配列は配列長、value/defaultValue未指定時の2個は維持。値型とイベントは変更しない |
| 向きのCSSセレクタ | 1.8.0の実DOMはdata-orientation。data-horizontal/verticalではトラック高が0px、Tabsが横並びになった | Slider、Tabs、ToggleGroup、Separator、ButtonGroupのCSSを実属性に合わせる。架空の状態属性を追加しない |
| ToggleGroupのstyle | 利用者styleが上流の内部--gapを丸ごと上書きする | 関数／オブジェクト形式を保持して--gapをmerge。利用者の明示指定は優先 |
| orientationの伝達 | Tabs／ToggleGroupは上流でdestructureしたorientationをprimitiveへ渡していない | 同じ公開propをprimitiveへ渡し、縦向きのキー操作も反映 |
| Sliderの操作名 | rootへaria-labelを付けても内部range inputの名前が空でaxe違反 | 既存aria-label/aria-labelledbyをthumbに伝達。新規必須propなし |
| Combobox内部icon操作の名前 | 自動生成のtrigger/removeボタンにaxe button-name違反 | Show suggestions / Clear selection / Remove itemの既定名。文字列chipは内容を削除名に含める |
| Tabsの非選択文字 | デモのlightテーマでforeground/60のコントラスト不足 | 標準muted-foregroundを参照 |

**Nova baselineはshadcn CLI 4.21.0の実生成コードで、補正前のままです。** 補正の必要性を隠さないため、標準fixtureにM3Eの補正を逆適用していません。混在試験のCalendar、Carousel、Sidebarだけは下位のButton等をM3E版に差し替えます。

## 維持している制約

Input/Fieldをfloating-label TextFieldへ置換していません。Labelとdescription/errorの関連付けは呼び出し側が行います。既存のBase UI Provider、ToggleGroup Context、Toast managerを維持しています。`asChild`互換層や独自loading propは追加していません。

局所テーマはPortal Contentへ明示します。DialogContentに公開されていないcontainer propを追加したり、ThemeProviderで自動検出したりはしません。

複数選択やprimitive固有のキャンセルは元の追加イベント引数を保持します。Base UIの内部実装すべてをshadcnラッパーの公開APIへ露出してはいません。

## 更新手順

1. 原本コミットと依存版を記録し、新しい原本を別snapshotへ保存する。
2. 上流のexport、props、既定値、DOM、data属性、各種値型を比較する。
3. 依存更新だけを標準fixtureで検証し、その後同じ依存でM3Eへ差し替える。
4. 本書の補正がまだ必要かを再確認する。上流で修正済みなら最小差分へ戻す。
5. 変更itemと依存元部品、混在fixture、実CLI導入を検証する。
6. 新版URLを作成し、公開済みパスの内容は変更しない。

導入先のローカル編集には、以前の配布TSX・新しい配布TSX・利用者TSXの三者差分を使用してください。CLIのdiffは意味を理解した自動マージではありません。

CLIの `menuColor: default` に従い、著者用ソースの `cn-menu-translucent` は適用しません。`bg-popover` を使用し、SelectのalignItemWithTrigger時のアニメーション抑止を保持します。

Base UI 1.8.0の通常Checkboxはnative form resetだけでuncontrolled stateを初期値へ戻す処理を持ちません。独自のreset state層は追加せず、フォームfixtureではcontrolled値をonResetで戻します。Tooltip例は既存のid/role/aria-describedby propsで説明の関連付けを明示しています。これらは上流基盤の振る舞いを外観変更で隠さないための利用例です。

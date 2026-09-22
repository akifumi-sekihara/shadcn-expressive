import {
  ArrowDownToLineIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CodeIcon,
  MoonIcon,
  PlusIcon,
  SparklesIcon,
  SunIcon,
  HeartIcon,
  Flower2Icon,
  LayersIcon,
} from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

import { FilterChipRecipe } from "@/registry/recipes/recipe-filter-chip";
import { InputChipRecipe } from "@/registry/recipes/recipe-input-chip";
import { SearchRecipe } from "@/registry/recipes/recipe-search";
import { SegmentedControlRecipe } from "@/registry/recipes/recipe-segmented-control";
import { ShapeMorphRecipe } from "@/registry/recipes/recipe-shape-morph";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/registry/ui/alert-dialog";
import { Badge } from "@/registry/ui/badge";
import { Button, buttonVariants } from "@/registry/ui/button";
import { ButtonGroup } from "@/registry/ui/button-group";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/registry/ui/card";
import { Checkbox } from "@/registry/ui/checkbox";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/registry/ui/combobox";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/registry/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
} from "@/registry/ui/dropdown-menu";
import { Input } from "@/registry/ui/input";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
} from "@/registry/ui/popover";
import { Progress, ProgressLabel, ProgressValue } from "@/registry/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/registry/ui/select";
import { Separator } from "@/registry/ui/separator";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/registry/ui/sheet";
import { Slider } from "@/registry/ui/slider";
import { Spinner } from "@/registry/ui/spinner";
import { Switch } from "@/registry/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/ui/tabs";
import { Textarea } from "@/registry/ui/textarea";
import { Toaster, toast } from "@/registry/ui/toast";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/registry/ui/tooltip";

const colors = ["ラベンダー", "セージ", "テラコッタ"];
function Demo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="gallery-demo">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
function Section({
  id,
  title,
  count,
  children,
}: {
  id: string;
  title: string;
  count: string;
  children: ReactNode;
}) {
  return (
    <section className="gallery-section" id={id}>
      <div className="gallery-section-heading">
        <h2>{title}</h2>
        <span>{count}</span>
      </div>
      <div className="gallery-grid">{children}</div>
    </section>
  );
}
export function App() {
  const [dark, setDark] = useState(false);
  const [volume, setVolume] = useState(40);
  const [checked, setChecked] = useState(true);
  return (
    <TooltipProvider>
      <Toaster>
        <div className="gallery-shell">
          <header className="gallery-header">
            <a className="gallery-logo" href="/">
              <span className="gallery-logo-mark">
                <Flower2Icon size={24} />
              </span>
              expressive
              <span className="text-muted-foreground text-xs font-normal tracking-normal">
                / shadcn
              </span>
            </a>
            <div className="gallery-row">
              <a
                href="#install"
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                導入ガイド <ArrowUpRightIcon />
              </a>
              <Button
                variant="outline"
                size="icon"
                aria-label={dark ? "ライトモード" : "ダークモード"}
                onClick={() => {
                  document.documentElement.classList.toggle("dark", !dark);
                  setDark(!dark);
                }}
              >
                {dark ? <SunIcon /> : <MoonIcon />}
              </Button>
            </div>
          </header>
          <main>
            <section className="gallery-hero">
              <div>
                <div className="gallery-eyebrow">
                  Source-owned · Base UI + Nova
                </div>
                <h1>
                  Familiar API.
                  <br />
                  <em>Expressive feel.</em>
                </h1>
                <p>
                  いつものコンポーネントに、少しの表情を。
                  <br />
                  Material 3 Expressiveに着想を得た、shadcn/uiレジストリ。
                  <br />
                  使い方とサイズはそのままに、あなたの色で。
                </p>
                <div className="gallery-row mt-6">
                  <a href="#components" className={buttonVariants()}>
                    コンポーネントを見る <ArrowDownToLineIcon />
                  </a>
                  <Badge variant="secondary">v0.2.0 · 26 components</Badge>
                </div>
              </div>
              <div className="gallery-art" aria-hidden="true">
                <div>
                  <SparklesIcon size={48} strokeWidth={1.3} />
                </div>
                <div>
                  <Flower2Icon size={62} strokeWidth={1.2} />
                </div>
                <div>
                  <LayersIcon size={48} strokeWidth={1.3} />
                </div>
                <div>
                  <HeartIcon size={50} strokeWidth={1.3} />
                </div>
              </div>
            </section>
            <div className="gallery-layout" id="components">
              <nav className="gallery-nav" aria-label="コンポーネント分類">
                <a href="#actions">アクション</a>
                <a href="#inputs">入力と選択</a>
                <a href="#surfaces">サーフェスと切替</a>
                <a href="#overlays">オーバーレイ</a>
                <a href="#feedback">フィードバック</a>
                <a href="#recipes">レシピ</a>
                <a href="#install">インストール</a>
                <small>
                  BASE UI 1.8.0
                  <br />
                  REACT 19 · TAILWIND 4<br />
                  共通CSS・専用Provider不要
                </small>
              </nav>
              <div>
                <Section id="actions" title="アクション" count="01 / ACTIONS">
                  <Demo title="Button · 6 variants">
                    <div className="gallery-row">
                      <Button
                        onClick={() =>
                          toast.add({ title: "保存しました", type: "success" })
                        }
                      >
                        <PlusIcon data-icon="inline-start" />
                        作成する
                      </Button>
                      <Button variant="secondary">下書き</Button>
                      <Button variant="outline">プレビュー</Button>
                      <Button variant="ghost">あとで</Button>
                      <Button variant="destructive">削除</Button>
                      <a
                        href="#install"
                        className={buttonVariants({ variant: "link" })}
                      >
                        詳しく見る
                      </a>
                    </div>
                  </Demo>
                  <Demo title="Button group · Sizes">
                    <div className="gallery-stack">
                      <div className="gallery-row">
                        <Button size="xs">Extra small</Button>
                        <Button size="sm">Small</Button>
                        <Button>Default</Button>
                        <Button size="lg">Large</Button>
                      </div>
                      <ButtonGroup>
                        <Button variant="outline">保存</Button>
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label="その他の保存方法"
                        >
                          <ChevronDownIcon />
                        </Button>
                      </ButtonGroup>
                    </div>
                  </Demo>
                  <Demo title="Toggle group · Segmented control">
                    <SegmentedControlRecipe />
                  </Demo>
                  <Demo title="Toggle · Filter chip">
                    <FilterChipRecipe />
                  </Demo>
                </Section>
                <Section id="inputs" title="入力と選択" count="02 / INPUTS">
                  <Demo title="Input · Textarea">
                    <div className="gallery-stack">
                      <label className="gallery-stack gap-2 text-sm">
                        プロジェクト名
                        <Input
                          placeholder="新しいアイデア"
                          name="project"
                          autoComplete="off"
                        />
                      </label>
                      <label className="gallery-stack gap-2 text-sm">
                        メモ
                        <Textarea placeholder="思いついたことを書き留める…" />
                      </label>
                    </div>
                  </Demo>
                  <Demo title="Input group · Search">
                    <SearchRecipe />
                    <div className="mt-5">
                      <InputChipRecipe />
                    </div>
                  </Demo>
                  <Demo title="Checkbox · Radio group · Switch">
                    <div className="gallery-stack">
                      <label className="gallery-row text-sm">
                        <Checkbox defaultChecked name="notifications" />
                        更新を受け取る
                      </label>
                      <RadioGroup defaultValue="personal" aria-label="利用目的">
                        <label className="gallery-row text-sm">
                          <RadioGroupItem value="personal" />
                          個人で利用
                        </label>
                        <label className="gallery-row text-sm">
                          <RadioGroupItem value="team" />
                          チームで利用
                        </label>
                      </RadioGroup>
                      <label className="gallery-row text-sm">
                        <Switch defaultChecked />
                        自動保存
                      </label>
                    </div>
                  </Demo>
                  <Demo title="Slider · Single & range">
                    <div className="gallery-stack">
                      <div className="flex justify-between text-sm">
                        <span>音量</span>
                        <output>{volume}%</output>
                      </div>
                      <Slider
                        aria-label="音量"
                        value={volume}
                        onValueChange={(value) => setVolume(value as number)}
                      />
                      <span className="text-sm">範囲</span>
                      <Slider aria-label="範囲" defaultValue={[20, 80]} />
                    </div>
                  </Demo>
                  <Demo title="Select">
                    <Select defaultValue="ラベンダー">
                      <SelectTrigger
                        aria-label="テーマカラー"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {colors.map((color) => (
                          <SelectItem key={color} value={color}>
                            {color}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Demo>
                  <Demo title="Combobox · Searchable">
                    <Combobox items={colors}>
                      <ComboboxInput
                        aria-label="カラー検索"
                        placeholder="カラーを選択"
                        showClear
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>候補がありません</ComboboxEmpty>
                        <ComboboxList>
                          {(color: string) => (
                            <ComboboxItem key={color} value={color}>
                              {color}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  </Demo>
                </Section>
                <Section
                  id="surfaces"
                  title="サーフェスと切替"
                  count="03 / SURFACES"
                >
                  <Demo title="Card · Badge">
                    <Card>
                      <CardHeader>
                        <Badge variant="secondary">新しいコレクション</Badge>
                        <CardTitle className="mt-2">
                          余白から、はじめよう。
                        </CardTitle>
                        <CardDescription>
                          小さなアイデアを育てる場所。
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm">
                          ブランドカラーとNovaの寸法を保ちながら、穏やかな曲線を取り入れます。
                        </p>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="secondary"
                          onClick={() =>
                            toast.add({
                              title: "コレクションに追加しました",
                              type: "success",
                            })
                          }
                        >
                          コレクションに追加 <PlusIcon />
                        </Button>
                      </CardFooter>
                    </Card>
                  </Demo>
                  <Demo title="Tabs · Separator">
                    <Tabs defaultValue="overview">
                      <TabsList>
                        <TabsTrigger value="overview">概要</TabsTrigger>
                        <TabsTrigger value="details">詳細</TabsTrigger>
                      </TabsList>
                      <TabsContent value="overview" className="pt-4">
                        <p>APIはいつものまま。</p>
                        <Separator className="my-4" />
                        <p className="text-muted-foreground">
                          形・色・状態に、表情を。
                        </p>
                      </TabsContent>
                      <TabsContent value="details" className="pt-4">
                        ソースを手元に置いて自由に編集できます。
                      </TabsContent>
                    </Tabs>
                  </Demo>
                </Section>
                <Section
                  id="overlays"
                  title="オーバーレイ"
                  count="04 / OVERLAYS"
                >
                  <Demo title="Dialog · Alert dialog · Sheet">
                    <div className="gallery-row">
                      <Dialog>
                        <DialogTrigger render={<Button variant="outline" />}>
                          ダイアログ
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>アイデアを保存</DialogTitle>
                            <DialogDescription>
                              新しいコレクションに名前をつけてください。
                            </DialogDescription>
                          </DialogHeader>
                          <Input
                            aria-label="コレクション名"
                            placeholder="週末のアイデア"
                          />
                          <DialogFooter>
                            <DialogClose
                              render={<Button variant="secondary" />}
                            >
                              閉じる
                            </DialogClose>
                            <DialogClose render={<Button />}>保存</DialogClose>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <AlertDialog>
                        <AlertDialogTrigger
                          render={<Button variant="outline" />}
                        >
                          確認
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              下書きを削除しますか？
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              これはデモです。実際のデータは削除されません。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>キャンセル</AlertDialogCancel>
                            <AlertDialogAction variant="destructive">
                              削除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                      <Sheet>
                        <SheetTrigger render={<Button variant="outline" />}>
                          シート
                        </SheetTrigger>
                        <SheetContent>
                          <SheetHeader>
                            <SheetTitle>ワークスペース設定</SheetTitle>
                            <SheetDescription>
                              自分に合う作業環境を。
                            </SheetDescription>
                          </SheetHeader>
                          <div className="px-4">
                            <label className="gallery-row text-sm">
                              <Switch defaultChecked />
                              更新通知
                            </label>
                          </div>
                        </SheetContent>
                      </Sheet>
                    </div>
                  </Demo>
                  <Demo title="Popover · Menu · Tooltip">
                    <div className="gallery-row">
                      <Popover>
                        <PopoverTrigger render={<Button variant="outline" />}>
                          ポップオーバー
                        </PopoverTrigger>
                        <PopoverContent>
                          <PopoverTitle>ちょっとしたヒント</PopoverTitle>
                          <PopoverDescription>
                            色は既存のCSS変数を利用します。
                          </PopoverDescription>
                        </PopoverContent>
                      </Popover>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={<Button variant="outline" />}
                        >
                          メニュー <ChevronDownIcon />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>プロジェクト</DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() =>
                                toast.add({ title: "複製しました" })
                              }
                            >
                              複製する
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem
                              checked={checked}
                              onCheckedChange={setChecked}
                            >
                              通知を受け取る
                            </DropdownMenuCheckboxItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <Button
                              size="icon"
                              variant="ghost"
                              aria-label="ソースコードの説明"
                              aria-describedby="source-tooltip"
                            />
                          }
                        >
                          <CodeIcon />
                        </TooltipTrigger>
                        <TooltipContent id="source-tooltip" role="tooltip">
                          ソースはあなたのもの
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </Demo>
                </Section>
                <Section
                  id="feedback"
                  title="フィードバック"
                  count="05 / FEEDBACK"
                >
                  <Demo title="Progress · Spinner">
                    <div className="gallery-stack">
                      <Progress value={64}>
                        <ProgressLabel>アップロード</ProgressLabel>
                        <ProgressValue />
                      </Progress>
                      <div className="gallery-row text-sm">
                        <Spinner />
                        準備しています
                        <Button
                          disabled
                          focusableWhenDisabled
                          variant="secondary"
                        >
                          <Spinner />
                          保存中
                        </Button>
                      </div>
                    </div>
                  </Demo>
                  <Demo title="Toast · Base UI manager">
                    <p className="text-muted-foreground mb-5 text-sm">
                      操作の結果を、さりげなく。
                    </p>
                    <Button
                      variant="secondary"
                      onClick={() =>
                        toast.add({
                          title: "変更を保存しました",
                          description: "すべての変更が反映されました。",
                          type: "success",
                          actionProps: {
                            children: "元に戻す",
                            onClick: () =>
                              toast.add({ title: "元に戻しました" }),
                          },
                        })
                      }
                    >
                      <CheckIcon />
                      通知を表示
                    </Button>
                  </Demo>
                </Section>
                <Section
                  id="recipes"
                  title="小さな表情を、もう少し"
                  count="06 / RECIPES"
                >
                  <Demo title="Optional · Shape morph">
                    <ShapeMorphRecipe />
                    <p className="text-muted-foreground mt-5 text-xs leading-6">
                      押すと少しだけ角丸が変化。reduced
                      motionにも対応した任意レシピです。
                    </p>
                  </Demo>
                  <Demo title="Your colors. Your components.">
                    <div
                      className="gallery-row"
                      style={
                        {
                          "--primary": "#35654b",
                          "--primary-foreground": "#ffffff",
                          "--secondary": "#d9eddf",
                          "--secondary-foreground": "#234e36",
                        } as React.CSSProperties
                      }
                    >
                      <Button>Forest</Button>
                      <Button variant="secondary">あなたのブランド</Button>
                      <Button variant="outline">自由に編集</Button>
                    </div>
                    <p className="text-muted-foreground mt-5 text-xs leading-6">
                      この領域だけのブランドカラー。PortalのテーマはContentへ明示して引き継ぎます。
                    </p>
                  </Demo>
                </Section>
                <section className="gallery-section" id="install">
                  <div className="gallery-section-heading">
                    <h2>必要な部品だけ、あなたのコードへ。</h2>
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm leading-7">
                    Base UI＋Nova／Tailwind
                    4のプロジェクトで利用できます。まず変更内容を確認し、編集済みの部品は差分を統合してください。この配布先はローカル開発用です。
                  </p>
                  <pre className="gallery-code">{`pnpm dlx shadcn@4.21.0 add ${location.origin}/r/v0.2.0/base-nova/button.json --dry-run\n\n# 差分確認後に導入\npnpm dlx shadcn@4.21.0 add ${location.origin}/r/v0.2.0/base-nova/button.json`}</pre>
                  <p className="text-muted-foreground mt-4 text-xs leading-6">
                    旧Radix版の基盤移行は別工程です。M3Eの完全再現ではなく、Webでの互換性を優先した翻案です。
                  </p>
                </section>
              </div>
            </div>
          </main>
          <footer className="gallery-footer">
            <span>
              expressive / Familiar foundations. A little more expression.
            </span>
            <a href="/r/v0.2.0/base-nova/registry.json">Registry JSON ↗</a>
          </footer>
        </div>
      </Toaster>
    </TooltipProvider>
  );
}

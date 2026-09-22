import { useRef, useState } from "react";
import type { ComponentProps, CSSProperties } from "react";

import * as NButton from "@/fixtures/nova/ui/button";
import { Calendar } from "@/fixtures/nova/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/fixtures/nova/ui/carousel";
import * as NCombobox from "@/fixtures/nova/ui/combobox";
import * as NDialog from "@/fixtures/nova/ui/dialog";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/fixtures/nova/ui/field";
import * as NInput from "@/fixtures/nova/ui/input";
import * as NProgress from "@/fixtures/nova/ui/progress";
import * as NSelect from "@/fixtures/nova/ui/select";
import {
  Sidebar,
  SidebarProvider,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/fixtures/nova/ui/sidebar";
import * as NSlider from "@/fixtures/nova/ui/slider";
import * as NToast from "@/fixtures/nova/ui/toast";
import * as MButton from "@/registry/ui/button";
import { Checkbox } from "@/registry/ui/checkbox";
import * as MCombobox from "@/registry/ui/combobox";
import * as MDialog from "@/registry/ui/dialog";
import * as MInput from "@/registry/ui/input";
import * as MProgress from "@/registry/ui/progress";
import * as MSelect from "@/registry/ui/select";
import * as MSlider from "@/registry/ui/slider";
import { Spinner } from "@/registry/ui/spinner";
import * as MToast from "@/registry/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/registry/ui/toggle-group";

const choices = ["Alpha", "Beta", "Gamma"];
function ForwardButton(props: ComponentProps<"button">) {
  return <button type="button" {...props} />;
}
export function Fixtures() {
  const nova = new URLSearchParams(location.search).get("baseline") === "nova";
  const { Button, buttonVariants } = nova ? NButton : MButton;
  const { Input } = nova ? NInput : MInput;
  const { Slider } = nova ? NSlider : MSlider;
  const { Progress, ProgressLabel } = nova ? NProgress : MProgress;
  const {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogClose,
  } = nova ? NDialog : MDialog;
  const { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } = nova
    ? NSelect
    : MSelect;
  const {
    Combobox,
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
  } = nova ? NCombobox : MCombobox;
  const { Toaster, toast } = nova ? NToast : MToast;
  const [submits, setSubmits] = useState(0);
  const [agree, setAgree] = useState(true);
  const [submitted, setSubmitted] = useState("");
  const [text, setText] = useState("初期値");
  const [selection, setSelection] = useState<string[]>(["a"]);
  const [event, setEvent] = useState("");
  const [refTag, setRefTag] = useState("");
  const [toastId, setToastId] = useState<string>("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const brand = {
    "--primary": "rgb(0, 90, 60)",
    "--primary-foreground": "white",
    "--popover": "rgb(225, 245, 235)",
    "--popover-foreground": "rgb(0, 30, 20)",
  } as CSSProperties;
  return (
    <Toaster>
      <main className="gallery-shell py-8">
        <h1 className="mb-4 text-2xl">
          Compatibility fixtures · {nova ? "Nova" : "M3E"}
        </h1>
        <div className="gallery-stack">
          <section aria-label="sizes" className="gallery-row">
            {(
              [
                "xs",
                "sm",
                "default",
                "lg",
                "icon-xs",
                "icon-sm",
                "icon",
                "icon-lg",
              ] as const
            ).map((size) => (
              <Button
                key={size}
                size={size}
                data-testid={`size-${size}`}
                aria-label={size}
              >
                {size.startsWith("icon") ? "+" : size}
              </Button>
            ))}
          </section>
          <section aria-label="composition" className="gallery-row">
            <Button
              ref={buttonRef}
              render={<ForwardButton />}
              onClick={() => setRefTag(buttonRef.current?.tagName ?? "missing")}
            >
              Ref button
            </Button>
            <output data-testid="ref-result">{refTag}</output>
            <Button
              render={(props, state) => (
                <button
                  type="button"
                  {...props}
                  data-render-disabled={state.disabled}
                />
              )}
            >
              Render function
            </Button>
            <a
              href="#destination"
              className={buttonVariants({ variant: "outline" })}
            >
              Native link
            </a>
            <Button
              disabled
              focusableWhenDisabled
              className={(state) =>
                state.disabled ? "bg-secondary h-9 rounded-lg" : "h-8"
              }
            >
              Focusable disabled
            </Button>
            <Button
              className="bg-secondary hover:bg-accent dark:bg-accent h-9 rounded-lg"
              data-testid="override"
            >
              Override
            </Button>
          </section>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmits((n) => n + 1);
              setSubmitted(
                JSON.stringify(
                  Object.fromEntries(
                    new FormData(
                      e.currentTarget,
                      (e.nativeEvent as SubmitEvent).submitter
                    )
                  )
                )
              );
            }}
            onReset={() => {
              setText("初期値");
              setAgree(true);
            }}
            className="gallery-stack"
            aria-label="fixture form"
          >
            <Field>
              <FieldLabel htmlFor="fixture-name">Name</FieldLabel>
              <Input
                id="fixture-name"
                name="name"
                defaultValue="Alice"
                required
                aria-describedby="name-help"
              />
              <FieldDescription id="name-help">
                Your display name
              </FieldDescription>
            </Field>
            <Input
              aria-label="Controlled input"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Field>
              <FieldLabel htmlFor="fixture-error">Invalid field</FieldLabel>
              <Input
                id="fixture-error"
                aria-invalid
                aria-describedby="error-help"
              />
              <FieldError id="error-help">Check this value</FieldError>
            </Field>
            <label className="gallery-row">
              <Checkbox
                name="agree"
                checked={agree}
                onCheckedChange={setAgree}
                value="yes"
              />
              Agree
            </label>
            <div className="gallery-row">
              <Button>Ordinary button</Button>
              <Button name="intent" value="save" type="submit">
                Submit form
              </Button>
              <Button type="reset" variant="outline">
                Reset form
              </Button>
            </div>
            <output data-testid="submits">{submits}</output>
            <output data-testid="submitted">{submitted}</output>
          </form>
          <section aria-label="sliders" className="gallery-stack">
            {[
              { name: "scalar", value: 40 },
              { name: "single", value: [40] },
              { name: "range", value: [20, 80] },
            ].map(({ name, value }) => (
              <div key={name} data-testid={`slider-${name}`}>
                <Slider
                  aria-label={name}
                  defaultValue={value}
                  onValueChange={(v, details) =>
                    setEvent(`${typeof v}:${details.reason}`)
                  }
                />
              </div>
            ))}
            <Slider aria-label="controlled scalar" value={40} />
            <Slider aria-label="controlled range" value={[20, 80]} />
            <div dir="rtl">
              <Slider aria-label="RTL slider" defaultValue={40} />
            </div>
            <Slider
              aria-label="vertical slider"
              orientation="vertical"
              className="h-32"
              defaultValue={[40]}
            />
            <output data-testid="event">{event}</output>
          </section>
          <section aria-label="progress" className="gallery-stack">
            {[0, 40, 100, null].map((value) => (
              <Progress
                key={String(value)}
                value={value}
                aria-label={`progress-${value}`}
              />
            ))}
            <Progress value={50} max={200}>
              <ProgressLabel>Custom max</ProgressLabel>
            </Progress>
            <Spinner data-testid="spinner" />
          </section>
          <ToggleGroup
            aria-label="Array selection"
            value={selection}
            onValueChange={(value, details) => {
              setSelection(value);
              setEvent(`${JSON.stringify(value)}:${details.reason}`);
            }}
          >
            <ToggleGroupItem value="a">A</ToggleGroupItem>
            <ToggleGroupItem value="b">B</ToggleGroupItem>
          </ToggleGroup>
          <div className="gallery-row">
            <Dialog>
              <DialogTrigger render={<Button />}>
                Open fixture dialog
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Fixture dialog</DialogTitle>
                  <DialogDescription>
                    Focus must return to trigger.
                  </DialogDescription>
                </DialogHeader>
                <Input aria-label="Dialog input" />
                <DialogClose render={<Button />}>Dismiss</DialogClose>
              </DialogContent>
            </Dialog>
            <Dialog
              onOpenChange={(open, details) => {
                if (open) {
                  details.cancel();
                }
              }}
            >
              <DialogTrigger render={<Button />}>
                Cancelled dialog
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Should not open</DialogTitle>
                <DialogDescription>Cancelled</DialogDescription>
              </DialogContent>
            </Dialog>
          </div>
          <Select defaultValue="Alpha">
            <SelectTrigger aria-label="Fixture select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {choices.map((choice) => (
                <SelectItem value={choice} key={choice}>
                  {choice}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Combobox items={choices}>
            <ComboboxInput
              aria-label="Fixture combobox"
              className={(state) =>
                state.open ? "ring-primary ring-2" : "bg-muted"
              }
              showClear
            />
            <ComboboxContent>
              <ComboboxList>
                {(choice: string) => (
                  <ComboboxItem key={choice} value={choice}>
                    {choice}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <section style={brand} aria-label="local brand">
            <Button data-testid="local-brand">Brand</Button>
            <Dialog>
              <DialogTrigger render={<Button />}>Branded dialog</DialogTrigger>
              <DialogContent style={brand}>
                <DialogTitle>Branded popup</DialogTitle>
                <DialogDescription>Explicit theme on portal.</DialogDescription>
                <Select>
                  <SelectTrigger aria-label="Nested brand select">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent style={brand}>
                    {choices.map((choice) => (
                      <SelectItem key={choice} value={choice}>
                        {choice}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </DialogContent>
            </Dialog>
          </section>
          <section aria-label="toast manager" className="gallery-row">
            <Button
              onClick={() =>
                setToastId(
                  toast.add({
                    title: "Managed notification",
                    timeout: 0,
                    actionProps: {
                      children: "Undo",
                      onClick: () => setEvent("undo"),
                    },
                  })
                )
              }
            >
              Add managed toast
            </Button>
            <Button
              onClick={() =>
                toast.update(toastId, { title: "Updated notification" })
              }
            >
              Update toast
            </Button>
            <Button onClick={() => toast.close(toastId)}>
              Close managed toast
            </Button>
            <Button
              onClick={() =>
                toast.add({ title: "Stack notification", timeout: 0 })
              }
            >
              Stack toast
            </Button>
          </section>
          <section aria-label="mixed components" className="gallery-grid">
            <Calendar mode="single" defaultMonth={new Date(2026, 8, 1)} />
            <Carousel className="mx-12">
              <CarouselContent>
                {choices.map((choice) => (
                  <CarouselItem key={choice}>
                    <div className="gallery-demo">{choice}</div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </section>
          <SidebarProvider className="min-h-0" style={{ height: 300 }}>
            <Sidebar collapsible="none">
              <SidebarHeader>Mixed sidebar</SidebarHeader>
              <SidebarContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton>Dashboard</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <SidebarTrigger />
              Dashboard content
            </SidebarInset>
          </SidebarProvider>
          <MDialog.Dialog>
            <MDialog.DialogTrigger render={<MButton.Button />}>
              Function composition dialog
            </MDialog.DialogTrigger>
            <MDialog.DialogContent
              className={(state) => (state.open ? "bg-secondary" : "bg-muted")}
            >
              <MDialog.DialogTitle>Composed dialog</MDialog.DialogTitle>
              <MDialog.DialogDescription>
                Function className state
              </MDialog.DialogDescription>
              <MButton.Button>First focus</MButton.Button>
              <MButton.Button>Last focus</MButton.Button>
            </MDialog.DialogContent>
          </MDialog.Dialog>
          <ToggleGroup
            orientation="vertical"
            aria-label="Vertical toggles"
            style={() => ({ color: "rgb(0, 90, 60)" })}
            defaultValue={["top"]}
          >
            <ToggleGroupItem value="top">Top</ToggleGroupItem>
            <ToggleGroupItem value="bottom">Bottom</ToggleGroupItem>
          </ToggleGroup>
          <div id="destination">Link destination</div>
        </div>
      </main>
    </Toaster>
  );
}

"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "cn";
import * as React from "react";

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={
            typeof className === "function"
              ? (state) =>
                  cn(
                    "bg-popover text-popover-foreground ring-foreground/10 data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-[var(--m3e-radius-popup,0.75rem)] p-2.5 text-sm shadow-md ring-1 outline-hidden transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:animate-none motion-reduce:transition-none",
                    className(state)
                  )
              : cn(
                  "bg-popover text-popover-foreground ring-foreground/10 data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-[var(--m3e-radius-popup,0.75rem)] p-2.5 text-sm shadow-md ring-1 outline-hidden transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:animate-none motion-reduce:transition-none",
                  className
                )
          }
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={
        typeof className === "function"
          ? (state) => cn("font-medium", className(state))
          : cn("font-medium", className)
      }
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={
        typeof className === "function"
          ? (state) => cn("text-muted-foreground", className(state))
          : cn("text-muted-foreground", className)
      }
      {...props}
    />
  );
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};

"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import { XIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/registry/ui/button";

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "fixed inset-0 isolate z-50 bg-black/10 transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs motion-reduce:animate-none motion-reduce:transition-none",
                className(state)
              )
          : cn(
              "fixed inset-0 isolate z-50 bg-black/10 transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs motion-reduce:animate-none motion-reduce:transition-none",
              className
            )
      }
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={
          typeof className === "function"
            ? (state) =>
                cn(
                  "bg-popover text-popover-foreground ring-foreground/10 fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[var(--m3e-radius-dialog,1.75rem)] p-4 text-sm ring-1 transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:animate-none motion-reduce:transition-none sm:max-w-sm",
                  className(state)
                )
            : cn(
                "bg-popover text-popover-foreground ring-foreground/10 fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[var(--m3e-radius-dialog,1.75rem)] p-4 text-sm ring-1 transition-[opacity,scale] duration-[var(--m3e-duration-enter,200ms)] ease-[var(--m3e-ease-spatial,cubic-bezier(0.2,0,0,1))] outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-[var(--m3e-duration-exit,150ms)] data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:animate-none motion-reduce:transition-none sm:max-w-sm",
                className
              )
        }
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-2 right-2"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-[var(--m3e-radius-dialog,1.75rem)] border-t p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={
        typeof className === "function"
          ? (state) =>
              cn("text-base leading-none font-medium", className(state))
          : cn("text-base leading-none font-medium", className)
      }
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "text-muted-foreground *:[a]:hover:text-foreground text-sm *:[a]:underline *:[a]:underline-offset-3",
                className(state)
              )
          : cn(
              "text-muted-foreground *:[a]:hover:text-foreground text-sm *:[a]:underline *:[a]:underline-offset-3",
              className
            )
      }
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};

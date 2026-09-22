"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";

function Progress({
  className,
  children,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={
        typeof className === "function"
          ? (state) => cn("flex flex-wrap gap-3", className(state))
          : cn("flex flex-wrap gap-3", className)
      }
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "bg-muted relative flex h-1 w-full items-center overflow-x-hidden rounded-full",
                className(state)
              )
          : cn(
              "bg-muted relative flex h-1 w-full items-center overflow-x-hidden rounded-full",
              className
            )
      }
      data-slot="progress-track"
      {...props}
    />
  );
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "bg-primary h-full transition-all motion-reduce:animate-none motion-reduce:transition-none",
                className(state)
              )
          : cn(
              "bg-primary h-full transition-all motion-reduce:animate-none motion-reduce:transition-none",
              className
            )
      }
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={
        typeof className === "function"
          ? (state) => cn("text-sm font-medium", className(state))
          : cn("text-sm font-medium", className)
      }
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "text-muted-foreground ml-auto text-sm tabular-nums",
                className(state)
              )
          : cn("text-muted-foreground ml-auto text-sm tabular-nums", className)
      }
      data-slot="progress-value"
      {...props}
    />
  );
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
};

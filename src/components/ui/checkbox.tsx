"use client";
import * as React from "react";
import * as C from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef<React.ComponentRef<typeof C.Root>, React.ComponentPropsWithoutRef<typeof C.Root>>(({ className, ...props }, ref) => (
  <C.Root ref={ref} className={cn("flex size-5 shrink-0 items-center justify-center rounded-md border border-input bg-surface transition-colors data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground", className)} {...props}>
    <C.Indicator><Check className="size-3.5" strokeWidth={3} /></C.Indicator>
  </C.Root>
));
Checkbox.displayName = "Checkbox";

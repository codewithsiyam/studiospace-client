"use client";
import * as React from "react";
import * as M from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/utils";

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;

export const DropdownMenuContent = React.forwardRef<React.ComponentRef<typeof M.Content>, React.ComponentPropsWithoutRef<typeof M.Content>>(({ className, sideOffset = 10, ...props }, ref) => (
  <M.Portal>
    <M.Content ref={ref} sideOffset={sideOffset} align="end" className={cn("z-50 min-w-60 rounded-xl border bg-surface p-1.5 text-foreground shadow-xl", className)} {...props} />
  </M.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuItem = React.forwardRef<React.ComponentRef<typeof M.Item>, React.ComponentPropsWithoutRef<typeof M.Item>>(({ className, ...props }, ref) => (
  <M.Item ref={ref} className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm outline-none transition-colors data-[highlighted]:bg-muted [&_svg]:size-4 [&_svg]:text-muted-foreground", className)} {...props} />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuLabel = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div className={cn("px-3 py-2", className)} {...props} />;
export const DropdownMenuSeparator = () => <M.Separator className="my-1.5 h-px bg-border" />;

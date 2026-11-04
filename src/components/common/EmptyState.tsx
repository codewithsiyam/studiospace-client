import type { LucideIcon } from "lucide-react";
import { Aperture } from "lucide-react";

export function EmptyState({ icon: Icon = Aperture, title, description, actions }: { icon?: LucideIcon; title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed bg-surface px-6 py-14 text-center">
      <span className="mb-5 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="font-display text-2xl">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}

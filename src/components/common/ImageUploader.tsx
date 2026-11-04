"use client";
import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { uploadImage } from "@/lib/api";
import { SmartImage } from "@/components/common/SmartImage";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

interface Props {
  label: string;
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  hint?: string;
  error?: string;
}

/** Validates type/size in the browser, uploads through the Express endpoint (imgbb key stays on the server) with real progress. */
export function ImageUploader({ label, value, onChange, max = 1, hint, error }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [uploads, setUploads] = useState<{ id: number; name: string; progress: number }[]>([]);
  const busy = uploads.length > 0;

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    const room = max - value.length;
    const picked = Array.from(files).slice(0, Math.max(room, 0));
    if (files.length > room) toast.info(`You can add ${max} image${max === 1 ? "" : "s"} here.`);
    const added: string[] = [];
    await Promise.all(
      picked.map(async (file, i) => {
        if (!ACCEPTED.includes(file.type)) return void toast.error(`${file.name}: only JPG, PNG or WebP images are allowed.`);
        if (file.size > MAX_BYTES) return void toast.error(`${file.name} is larger than 5 MB.`);
        const id = Date.now() + i;
        setUploads((u) => [...u, { id, name: file.name, progress: 0 }]);
        try {
          const url = await uploadImage(file, (p) => setUploads((u) => u.map((x) => (x.id === id ? { ...x, progress: p } : x))));
          added.push(url);
        } catch (err) {
          toast.error(err instanceof Error ? err.message : `Could not upload ${file.name}`);
        } finally {
          setUploads((u) => u.filter((x) => x.id !== id));
        }
      }),
    );
    if (added.length) onChange(max === 1 ? added.slice(0, 1) : [...value, ...added].slice(0, max));
    if (input.current) input.current.value = "";
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium">{label}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {value.map((url, i) => (
          <div key={url + i} className="group relative">
            <SmartImage src={url} alt={`${label} ${i + 1}`} wrapperClassName="aspect-[4/3] rounded-xl border" />
            <button type="button" onClick={() => onChange(value.filter((_, idx) => idx !== i))} className="absolute right-1.5 top-1.5 rounded-full bg-background/90 p-1 text-foreground shadow transition hover:bg-background" aria-label={`Remove image ${i + 1}`}>
              <X className="size-4" />
            </button>
          </div>
        ))}
        {uploads.map((u) => (
          <div key={u.id} className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border bg-muted p-3 text-xs" role="status">
            <Loader2 className="size-5 animate-spin" aria-hidden />
            <span className="w-full truncate text-center">{u.name}</span>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-border"><div className="h-full bg-accent transition-all" style={{ width: `${u.progress}%` }} /></div>
            <span>{u.progress}%</span>
          </div>
        ))}
        {value.length + uploads.length < max && (
          <button type="button" onClick={() => input.current?.click()} disabled={busy && max === 1} className={cn("flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed text-sm text-muted-foreground transition-colors hover:border-ring hover:text-foreground", error && "border-danger")}>
            <ImagePlus className="size-6" aria-hidden />
            Add image
          </button>
        )}
      </div>
      <input ref={input} type="file" accept={ACCEPTED.join(",")} multiple={max > 1} className="sr-only" onChange={(e) => void handleFiles(e.target.files)} aria-label={label} />
      {hint && !error && <p className="mt-2 text-xs text-muted-foreground">{hint}</p>}
      {error && <p className="mt-2 text-xs text-danger" role="alert">{error}</p>}
    </div>
  );
}

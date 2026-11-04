"use client";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  priority?: boolean;
  wrapperClassName?: string;
}

/** Image with a fixed-ratio wrapper (no layout shift), lazy loading and a branded fallback if the URL fails. */
export function SmartImage({ src, alt = "", className, wrapperClassName, priority, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-muted", wrapperClassName)}>
      {!failed && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn("size-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", className)}
          {...props}
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground" role="img" aria-label={alt || "Image unavailable"}>
          <ImageOff className="size-7" aria-hidden />
          <span className="text-xs">Image unavailable</span>
        </div>
      )}
    </div>
  );
}

"use client";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="container-page section-y flex flex-col items-center text-center">
      <h1>Something broke on our set</h1>
      <p className="mt-4 max-w-md text-muted-foreground">An unexpected error stopped this page from loading. Try again, and if it keeps happening, come back in a few minutes.</p>
      <Button className="mt-8" onClick={reset}><RotateCcw aria-hidden />Try again</Button>
    </div>
  );
}

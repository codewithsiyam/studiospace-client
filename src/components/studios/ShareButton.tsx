"use client";
import { Link2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ShareButton({ title }: { title: string }) {
  async function copy() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error(`Could not copy automatically. Copy this link: ${url}`);
    }
  }
  return <Button variant="outline" size="sm" onClick={copy} aria-label={`Copy link to ${title}`}><Link2 aria-hidden />Copy link</Button>;
}

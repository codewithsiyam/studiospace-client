"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";

export function NewsletterForm({ id = "newsletter" }: { id?: string }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await apiFetch<{ alreadySubscribed: boolean }>("/newsletter", { method: "POST", body: { email } });
      toast.success(data.alreadySubscribed ? "You are already on the list" : "You are subscribed. Thank you!");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not subscribe");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row" noValidate>
      <label htmlFor={id} className="sr-only">Email address</label>
      <Input id={id} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" className="rounded-full" />
      <Button type="submit" loading={loading} className="shrink-0">Subscribe</Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth-client";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="!size-5" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.4a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.200-4 1.200-3.100 0-5.700-2.100-6.600-4.900H1.400v3.100A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.400 14.400a7.200 7.200 0 0 1 0-4.800V6.500H1.400a12 12 0 0 0 0 11l4-3.100Z" />
      <path fill="#EA4335" d="M12 4.800c1.800 0 3.300.6 4.600 1.800l3.400-3.400A12 12 0 0 0 1.400 6.500l4 3.100C6.300 6.900 8.900 4.800 12 4.800Z" />
    </svg>
  );
}

export function GoogleButton({ next }: { next: string }) {
  const [loading, setLoading] = useState(false);
  async function go() {
    setLoading(true);
    const { error } = await signIn.social({ provider: "google", callbackURL: next });
    if (error) {
      setLoading(false);
      toast.error(error.message ?? "Google sign-in is not available right now.");
    }
  }
  return (
    <Button type="button" variant="outline" size="lg" className="w-full" loading={loading} onClick={() => void go()}>
      {!loading && <GoogleMark />}
      Continue with Google
    </Button>
  );
}

import { createAuthClient } from "better-auth/react";

// Same-origin: the Next.js rewrite forwards /api/auth/* to Express, so cookies stay first-party.
export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
});

export const { signIn, signUp, signOut, useSession } = authClient;

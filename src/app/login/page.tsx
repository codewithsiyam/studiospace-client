import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell, AuthLink } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell title="Log in to StudioSpace" description="Pick up where you left off: your bookings, listings and saved studios." footer={<>New here? <AuthLink href="/register">Create an account</AuthLink></>}>
      <Suspense fallback={<div className="h-72" aria-busy />}><LoginForm /></Suspense>
    </AuthShell>
  );
}

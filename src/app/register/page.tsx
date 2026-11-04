import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthShell, AuthLink } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthShell title="Create your account" description="One account works for booking studios and for hosting your own space." footer={<>Already have an account? <AuthLink href="/login">Log in</AuthLink></>}>
      <Suspense fallback={<div className="h-96" aria-busy />}><RegisterForm /></Suspense>
    </AuthShell>
  );
}

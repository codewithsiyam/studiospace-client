"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Eye, EyeOff, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/common/Field";
import { GoogleButton } from "./GoogleButton";
import { signUp } from "@/lib/auth-client";
import { registerSchema, type RegisterValues } from "@/lib/validations";
import { safeNext } from "@/lib/redirect";
import { cn } from "@/lib/utils";

const RULES = [
  { label: "At least 6 characters", test: (v: string) => v.length >= 6 },
  { label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
];

export function RegisterForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [show, setShow] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", photoUrl: "", password: "" },
  });
  const password = watch("password") ?? "";

  async function onSubmit(values: RegisterValues) {
    setFormError(null);
    const { error } = await signUp.email({ name: values.name, email: values.email, password: values.password, image: values.photoUrl || undefined });
    if (error) {
      const message = error.message ?? "Could not create your account.";
      setFormError(message);
      toast.error(message);
      return;
    }
    toast.success("Account created. Please log in to continue.");
    router.push(next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {formError && <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-sm text-danger">{formError}</p>}
      <Field label="Full name" htmlFor="name" error={errors.name?.message}>
        <Input id="name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
      </Field>
      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} {...register("email")} />
      </Field>
      <Field label="Photo URL (optional)" htmlFor="photoUrl" error={errors.photoUrl?.message} hint="A link to a profile picture. Leave empty to use your initials.">
        <Input id="photoUrl" type="url" inputMode="url" placeholder="https://..." aria-invalid={!!errors.photoUrl} {...register("photoUrl")} />
      </Field>
      <Field label="Password" htmlFor="password" error={errors.password?.message}>
        <div className="relative">
          <Input id="password" type={show ? "text" : "password"} autoComplete="new-password" className="pr-11" aria-invalid={!!errors.password} {...register("password")} />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={show ? "Hide password" : "Show password"}>
            {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>
        <ul className="mt-2 space-y-1 text-xs">
          {RULES.map((r) => {
            const ok = r.test(password);
            return (
              <li key={r.label} className={cn("flex items-center gap-1.5", ok ? "text-success" : "text-muted-foreground")}>
                {ok ? <Check className="size-3.5" aria-hidden /> : <X className="size-3.5" aria-hidden />}{r.label}<span className="sr-only">{ok ? " (met)" : " (not met)"}</span>
              </li>
            );
          })}
        </ul>
      </Field>
      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Create account</Button>
      <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
      <GoogleButton next={next} />
    </form>
  );
}

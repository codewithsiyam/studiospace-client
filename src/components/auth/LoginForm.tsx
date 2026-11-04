"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Field } from "@/components/common/Field";
import { GoogleButton } from "./GoogleButton";
import { signIn } from "@/lib/auth-client";
import { useAuth } from "@/hooks/use-session";
import { loginSchema, type LoginValues } from "@/lib/validations";
import { safeNext } from "@/lib/redirect";

export function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { isAuthenticated, isPending } = useAuth();
  const [show, setShow] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (!isPending && isAuthenticated) router.replace(next);
  }, [isPending, isAuthenticated, next, router]);

  async function onSubmit(values: LoginValues) {
    setFormError(null);
    const { error } = await signIn.email({ email: values.email, password: values.password });
    if (error) {
      const message = error.status === 401 || error.status === 400 ? "Email or password is incorrect." : (error.message ?? "Could not log in. Please try again.");
      setFormError(message);
      toast.error(message);
      return;
    }
    toast.success("Welcome back!");
    router.replace(next);
    router.refresh();
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {formError && <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-sm text-danger">{formError}</p>}
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} {...register("email")} />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="relative">
            <Input id="password" type={show ? "text" : "password"} autoComplete="current-password" className="pr-11" aria-invalid={!!errors.password} {...register("password")} />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
        </Field>
        <div className="text-right">
          <button type="button" onClick={() => setForgotOpen(true)} className="text-sm font-medium underline underline-offset-4">Forgot password?</button>
        </div>
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Log in</Button>
        <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
        <GoogleButton next={next} />
      </form>
      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent side="center">
          <DialogTitle>Password reset is not enabled yet</DialogTitle>
          <DialogDescription>
            This demo does not send emails, so passwords cannot be reset. You can create a new account on the register page, or log in with Google.
          </DialogDescription>
          <div className="mt-6 flex justify-end"><Button onClick={() => setForgotOpen(false)}>Got it</Button></div>
        </DialogContent>
      </Dialog>
    </>
  );
}

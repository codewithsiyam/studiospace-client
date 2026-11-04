import Link from "next/link";
import { SmartImage } from "@/components/common/SmartImage";

export function AuthShell({ title, description, children, footer, image = "/images/hero/photo.svg" }: { title: string; description: string; children: React.ReactNode; footer: React.ReactNode; image?: string }) {
  return (
    <div className="container-page section-y">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border bg-surface lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <SmartImage src={image} alt="" wrapperClassName="absolute inset-0 h-full" priority />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-8 text-white">
            <p className="font-display text-3xl leading-tight">Find your space. Create your vision.</p>
            <p className="mt-2 text-sm text-white/80">Book creative studios from hosts near you, or list your own.</p>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <h1 className="!text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </div>
    </div>
  );
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="font-semibold text-foreground underline underline-offset-4">{children}</Link>;
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CreatorPromo() {
  return (
    <section className="section-y" aria-labelledby="promo-heading">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-3xl border bg-surface md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/categories/art-workshop.svg" alt="" loading="lazy" className="aspect-[4/3] size-full object-cover md:aspect-auto" />
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <h2 id="promo-heading">Have a space creators would love?</h2>
            <p className="mt-4 text-muted-foreground">Add your studio with photos, equipment and house rules. Choose your hourly rate, then confirm or decline each request yourself. You can pause a listing at any time.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/add-studio">List your studio</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/how-it-works">How hosting works</Link></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

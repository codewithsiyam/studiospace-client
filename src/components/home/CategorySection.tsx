import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CATEGORIES } from "@/lib/constants";
import { serverFetch } from "@/lib/api";
import type { CategoryCount } from "@/types/studio";

export async function CategorySection() {
  const counts = new Map<string, number>();
  try {
    (await serverFetch<CategoryCount[]>("/studios/categories")).data.forEach((c) => counts.set(c.slug, c.count));
  } catch {
    /* counts are optional decoration */
  }

  return (
    <section className="section-y bg-muted/60" aria-labelledby="cat-heading">
      <div className="container-page">
        <SectionHeading title="Browse by studio type" description="Pick the kind of space your project needs. We will filter the listings for you." />
        <span id="cat-heading" className="sr-only">Browse by studio type</span>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {CATEGORIES.map((c, i) => {
            const n = counts.get(c.slug);
            return (
              <li key={c.slug} className={i === 4 ? "col-span-2 lg:col-span-1" : undefined}>
                <Link href={`/studios?category=${c.slug}`} className="group relative block overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105 max-lg:aspect-[4/3]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/90 via-[#101820]/20 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-[#f6f4ef]">
                    <c.icon className="mb-2 size-5 text-[#E9A75B]" aria-hidden />
                    <h3 className="text-xl text-[#f6f4ef]">{c.label}</h3>
                    <p className="mt-1 text-xs text-[#f6f4ef]/80">{n === undefined ? c.blurb : `${n} ${n === 1 ? "space" : "spaces"} available`}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

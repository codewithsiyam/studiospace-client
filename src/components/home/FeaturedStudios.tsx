import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StudioGrid } from "@/components/studios/StudioGrid";
import { serverFetch } from "@/lib/api";
import type { Studio } from "@/types/studio";

export async function FeaturedStudios() {
  let studios: Studio[] = [];
  let failed = false;
  let reason = "";
  try {
    studios = (await serverFetch<Studio[]>("/studios/featured")).data;
  } catch (err) {
    failed = true;
    reason = err instanceof Error ? err.message : "";
  }

  return (
    <section className="section-y" aria-labelledby="featured-heading">
      <div className="container-page">
        <SectionHeading
          title="Featured studios"
          description="Our top-rated spaces right now, straight from the live listings."
          action={<Button asChild variant="outline"><Link href="/studios">See all studios</Link></Button>}
        />
        <span id="featured-heading" className="sr-only">Featured studios</span>
        {failed ? (
          <EmptyState icon={AlertTriangle} title="Studios are taking a moment to load" description={process.env.NODE_ENV !== "production" ? `${reason} Start the API (npm run dev in studiospace-server), confirm MongoDB is connected, then refresh.` : "The StudioSpace API did not respond. If the server was asleep, refresh in a few seconds."} actions={<><Button asChild variant="outline"><Link href="/">Try again</Link></Button><Button asChild variant="ghost"><Link href="/studios">Browse studios</Link></Button></>} />
        ) : studios.length === 0 ? (
          <EmptyState title="No studios listed yet" description="Be the first host on StudioSpace." actions={<Button asChild><Link href="/add-studio">Add a studio</Link></Button>} />
        ) : (
          <StudioGrid studios={studios} />
        )}
      </div>
    </section>
  );
}

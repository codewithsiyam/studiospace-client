"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { StudioGridSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/SectionHeading";
import { PrivatePage } from "@/components/common/PrivatePage";
import { StudioGrid } from "@/components/studios/StudioGrid";
import { apiFetch } from "@/lib/api";
import type { Studio } from "@/types/studio";

function Saved() {
  const [studios, setStudios] = useState<Studio[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    apiFetch<Studio[]>("/wishlist").then((r) => setStudios(r.data)).catch((e) => setError(e instanceof Error ? e.message : "Could not load saved studios."));
  }, []);
  return (
    <div className="container-page section-y">
      <PageHeader title="Saved studios" description="Studios you marked with the heart. Remove one and it disappears after you refresh." />
      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">{error}</p>}
      {!studios && !error && <StudioGridSkeleton count={3} />}
      {studios && studios.length === 0 && <EmptyState icon={Heart} title="Nothing saved yet" description="Tap the heart on a studio card to keep it here." actions={<Link href="/studios" className={buttonVariants()}>Explore studios</Link>} />}
      {studios && studios.length > 0 && <StudioGrid studios={studios} />}
    </div>
  );
}

export default function SavedPage() {
  return <PrivatePage>{() => <Saved />}</PrivatePage>;
}

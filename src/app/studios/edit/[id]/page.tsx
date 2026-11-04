"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PrivatePage } from "@/components/common/PrivatePage";
import { PageHeader } from "@/components/common/SectionHeading";
import { PageSkeleton } from "@/components/common/LoadingSkeleton";
import { StudioForm } from "@/components/studios/StudioForm";
import { apiFetch } from "@/lib/api";
import type { StudioDetail } from "@/types/studio";

function EditContent({ id, user }: { id: string; user: { name: string; email: string } }) {
  const router = useRouter();
  const [studio, setStudio] = useState<StudioDetail | null>(null);

  useEffect(() => {
    apiFetch<StudioDetail>(`/studios/${id}`)
      .then(({ data }) => {
        if (!data.isOwner) {
          toast.error("You can only edit your own listings.");
          router.replace("/my-listings");
          return;
        }
        setStudio(data);
      })
      .catch((err) => {
        toast.error(err instanceof Error ? err.message : "Could not load the studio.");
        router.replace("/my-listings");
      });
  }, [id, router]);

  if (!studio) return <PageSkeleton />;
  return (
    <div className="container-page section-y">
      <PageHeader title="Edit studio" description={`Update "${studio.title}". Changes apply to new requests straight away.`} />
      <StudioForm mode="edit" initial={studio} owner={user} />
    </div>
  );
}

export default function EditStudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <PrivatePage>{(user) => <EditContent id={id} user={{ name: user.name, email: user.email }} />}</PrivatePage>;
}

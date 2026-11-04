"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, MapPin, Pencil, PlusCircle, Power, Store, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { ListSkeleton } from "@/components/common/LoadingSkeleton";
import { PageHeader } from "@/components/common/SectionHeading";
import { PrivatePage } from "@/components/common/PrivatePage";
import { SmartImage } from "@/components/common/SmartImage";
import { StatusBadge } from "@/components/common/StatusBadge";
import { apiFetch } from "@/lib/api";
import { categoryLabel } from "@/lib/constants";
import { formatCurrency } from "@/lib/formatters";
import type { Studio } from "@/types/studio";

function Listings() {
  const [studios, setStudios] = useState<Studio[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<Studio | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch<Studio[]>("/studios/my-listings")
      .then(({ data }) => { setStudios(data); setError(null); })
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load your listings."));
  }, []);
  useEffect(load, [load]);

  async function remove() {
    if (!toDelete) return;
    setBusy(true);
    try {
      await apiFetch(`/studios/${toDelete.id}`, { method: "DELETE" });
      toast.success(`"${toDelete.title}" was deleted`);
      setStudios((s) => s?.filter((x) => x.id !== toDelete.id) ?? null);
      setToDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete the studio.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleStatus(s: Studio) {
    const status = s.status === "active" ? "inactive" : "active";
    try {
      await apiFetch(`/studios/${s.id}`, { method: "PATCH", body: { status } });
      toast.success(status === "active" ? "Listing is active again" : "Listing is inactive and will not take new requests");
      setStudios((list) => list?.map((x) => (x.id === s.id ? { ...x, status } : x)) ?? null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not change the status.");
    }
  }

  return (
    <div className="container-page section-y">
      <PageHeader title="My studio listings" description="Everything you host. Update details, pause a listing or remove it." action={<Link href="/add-studio" className={buttonVariants()}><PlusCircle />Add new studio</Link>} />
      {error && <p role="alert" className="mb-6 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger">{error} <button className="underline" onClick={load}>Try again</button></p>}
      {!studios && !error && <ListSkeleton rows={3} />}
      {studios && studios.length === 0 && (
        <EmptyState icon={Store} title="You have not listed a studio yet" description="List your first space and start receiving booking requests." actions={<Link href="/add-studio" className={buttonVariants()}>Add your first studio</Link>} />
      )}
      {studios && studios.length > 0 && (
        <ul className="space-y-4">
          {studios.map((s) => (
            <li key={s.id} className="flex flex-col gap-4 rounded-2xl border bg-surface p-4 sm:flex-row sm:items-center">
              <Link href={`/studios/${s.id}`} className="block sm:w-48 sm:shrink-0" aria-label={`View ${s.title}`}>
                <SmartImage src={s.imageUrl} alt="" wrapperClassName="aspect-[4/3] rounded-xl" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="!text-xl !font-semibold"><Link href={`/studios/${s.id}`} className="hover:underline">{s.title}</Link></h2>
                  <StatusBadge status={s.status} />
                  {!!s.pendingRequests && <Badge className="border-warning/30 bg-warning/15 text-warning"><Inbox className="size-3" aria-hidden />{s.pendingRequests} pending</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{categoryLabel(s.category)} · {formatCurrency(s.hourlyRate)} / hr</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" aria-hidden />{s.location.address}, {s.location.city}</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:flex-col sm:items-stretch">
                <Link href={`/studios/edit/${s.id}`} className={buttonVariants({ variant: "outline", size: "sm" })}><Pencil />Update</Link>
                <Button variant="outline" size="sm" onClick={() => void toggleStatus(s)}><Power />{s.status === "active" ? "Set inactive" : "Set active"}</Button>
                <Button variant="outline" size="sm" className="text-danger" onClick={() => setToDelete(s)}><Trash2 />Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this studio?"
        description={<p>"{toDelete?.title}" will be removed permanently. Studios with pending or upcoming bookings cannot be deleted; set them to inactive instead.</p>}
        confirmLabel="Delete studio"
        destructive
        loading={busy}
        onConfirm={remove}
      />
    </div>
  );
}

export default function MyListingsPage() {
  return <PrivatePage>{() => <Listings />}</PrivatePage>;
}

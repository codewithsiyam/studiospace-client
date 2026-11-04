"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lightbulb } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Field } from "@/components/common/Field";
import { ImageUploader } from "@/components/common/ImageUploader";
import { apiFetch, ApiError } from "@/lib/api";
import { AMENITIES, CATEGORIES } from "@/lib/constants";
import { studioFormSchema, type StudioFormValues } from "@/lib/validations";
import type { Studio } from "@/types/studio";

interface Props {
  mode: "create" | "edit";
  owner: { name: string; email: string };
  initial?: Studio;
}

const TIPS = [
  "Add a bright main photo and a few gallery shots from different angles.",
  "Describe the room size, ceiling height, access and what is included.",
  "Only tick amenities that are really available on the day.",
  "Set a realistic capacity so guests plan their crew size.",
  "Write clear rules: noise, cleaning, equipment handling, finish time.",
];

export function StudioForm({ mode, owner, initial }: Props) {
  const router = useRouter();
  const [mainImage, setMainImage] = useState<string[]>(initial?.imageUrl ? [initial.imageUrl] : []);
  const [gallery, setGallery] = useState<string[]>(initial?.images ?? []);
  const [amenities, setAmenities] = useState<string[]>(initial?.amenities ?? []);
  const [imageError, setImageError] = useState<string>();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<StudioFormValues>({
    resolver: zodResolver(studioFormSchema),
    defaultValues: initial
      ? {
          title: initial.title,
          category: initial.category,
          hourlyRate: initial.hourlyRate,
          securityDeposit: initial.securityDeposit,
          maxCapacity: initial.maxCapacity,
          address: initial.location.address,
          city: initial.location.city,
          description: initial.description,
          rules: initial.rules.join("\n"),
          status: initial.status,
        }
      : { status: "active", securityDeposit: 0 },
  });

  const toggleAmenity = (slug: string, on: boolean) => setAmenities((a) => (on ? [...a, slug] : a.filter((x) => x !== slug)));

  async function onSubmit(values: StudioFormValues) {
    if (!mainImage[0]) {
      setImageError("Add a main image for the listing.");
      toast.error("Please add a main image.");
      return;
    }
    setImageError(undefined);
    const body = {
      title: values.title,
      category: values.category,
      description: values.description,
      hourlyRate: values.hourlyRate,
      securityDeposit: values.securityDeposit,
      maxCapacity: values.maxCapacity,
      location: { address: values.address, city: values.city, state: initial?.location.state ?? "", country: initial?.location.country ?? "Bangladesh" },
      imageUrl: mainImage[0],
      images: gallery,
      amenities,
      rules: (values.rules ?? "").split("\n").map((r) => r.trim()).filter(Boolean),
      status: values.status,
    };
    try {
      if (mode === "create") await apiFetch("/studios", { method: "POST", body });
      else await apiFetch(`/studios/${initial!.id}`, { method: "PATCH", body });
      toast.success(mode === "create" ? "Studio listed successfully" : "Studio updated");
      router.push("/my-listings");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        toast.error("Your session expired. Please log in again.");
        router.push("/login?next=/add-studio");
        return;
      }
      toast.error(err instanceof Error ? err.message : "Could not save the studio.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-8">
        <section className="space-y-5 rounded-2xl border bg-surface p-5 sm:p-7">
          <h2 className="!text-2xl">Basics</h2>
          <Field label="Studio title" htmlFor="title" error={errors.title?.message}>
            <Input id="title" placeholder="e.g. The White Room Studio" aria-invalid={!!errors.title} {...register("title")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Category" htmlFor="category" error={errors.category?.message}>
              <Select id="category" defaultValue="" aria-invalid={!!errors.category} {...register("category")}>
                <option value="" disabled>Select a category</option>
                {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
              </Select>
            </Field>
            <Field label="Listing status" htmlFor="status" hint="Inactive listings stay hidden and cannot be booked.">
              <Select id="status" {...register("status")}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Hourly rate ($)" htmlFor="hourlyRate" error={errors.hourlyRate?.message}>
              <Input id="hourlyRate" type="number" step="0.01" min="0" inputMode="decimal" aria-invalid={!!errors.hourlyRate} {...register("hourlyRate", { valueAsNumber: true })} />
            </Field>
            <Field label="Security deposit ($)" htmlFor="securityDeposit" error={errors.securityDeposit?.message}>
              <Input id="securityDeposit" type="number" step="0.01" min="0" inputMode="decimal" aria-invalid={!!errors.securityDeposit} {...register("securityDeposit", { valueAsNumber: true })} />
            </Field>
            <Field label="Max capacity" htmlFor="maxCapacity" error={errors.maxCapacity?.message}>
              <Input id="maxCapacity" type="number" min="1" inputMode="numeric" aria-invalid={!!errors.maxCapacity} {...register("maxCapacity", { valueAsNumber: true })} />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Street address" htmlFor="address" error={errors.address?.message}>
              <Input id="address" placeholder="House, road, area" aria-invalid={!!errors.address} {...register("address")} />
            </Field>
            <Field label="City" htmlFor="city" error={errors.city?.message}>
              <Input id="city" placeholder="Dhaka" aria-invalid={!!errors.city} {...register("city")} />
            </Field>
          </div>
        </section>

        <section className="space-y-6 rounded-2xl border bg-surface p-5 sm:p-7">
          <h2 className="!text-2xl">Photos</h2>
          <ImageUploader label="Main image" value={mainImage} onChange={(v) => { setMainImage(v); setImageError(undefined); }} max={1} hint="JPG, PNG or WebP, up to 5 MB. This is the card image." error={imageError} />
          <ImageUploader label="Gallery images" value={gallery} onChange={setGallery} max={8} hint="Up to 8 more images for the studio page carousel." />
        </section>

        <section className="space-y-5 rounded-2xl border bg-surface p-5 sm:p-7">
          <h2 className="!text-2xl">Amenities</h2>
          <fieldset>
            <legend className="sr-only">Amenities</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {AMENITIES.map((a) => (
                <label key={a.slug} className="flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-sm has-[:focus-visible]:outline-2">
                  <Checkbox checked={amenities.includes(a.slug)} onCheckedChange={(c) => toggleAmenity(a.slug, c === true)} />
                  {a.label}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="space-y-5 rounded-2xl border bg-surface p-5 sm:p-7">
          <h2 className="!text-2xl">Details</h2>
          <Field label="Detailed overview" htmlFor="description" error={errors.description?.message} hint="At least 30 characters.">
            <Textarea id="description" rows={6} aria-invalid={!!errors.description} {...register("description")} />
          </Field>
          <Field label="Studio rules (one per line)" htmlFor="rules" error={errors.rules?.message}>
            <Textarea id="rules" rows={4} placeholder={"No food on the cyclorama\nWipe down equipment after use"} {...register("rules")} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Host name" htmlFor="ownerName" hint="Taken from your account.">
              <Input id="ownerName" value={owner.name} readOnly aria-readonly className="bg-muted" />
            </Field>
            <Field label="Host email" htmlFor="ownerEmail" hint="Taken from your account.">
              <Input id="ownerEmail" value={owner.email} readOnly aria-readonly className="bg-muted" />
            </Field>
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" size="lg" onClick={() => router.push("/my-listings")} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" size="lg" loading={isSubmitting}>{mode === "create" ? "Publish studio" : "Save changes"}</Button>
        </div>
      </div>

      <aside className="h-fit rounded-2xl border bg-muted/50 p-5 lg:sticky lg:top-24">
        <h2 className="flex items-center gap-2 text-lg font-semibold"><Lightbulb className="size-5 text-accent" aria-hidden />Make it bookable</h2>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          {TIPS.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </aside>
    </form>
  );
}

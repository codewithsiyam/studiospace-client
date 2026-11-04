"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation, Pagination, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { SmartImage } from "@/components/common/SmartImage";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function StudioGallery({ images, title }: { images: string[]; title: string }) {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const list = images.length ? images : [""];

  return (
    <div>
      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, A11y, Thumbs]}
          navigation={{ prevEl: ".gal-prev", nextEl: ".gal-next" }}
          pagination={{ clickable: true }}
          keyboard
          thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
          className="gallery-swiper overflow-hidden rounded-2xl"
          a11y={{ prevSlideMessage: "Previous photo", nextSlideMessage: "Next photo" }}
        >
          {list.map((src, i) => (
            <SwiperSlide key={src + i}>
              <button type="button" onClick={() => setLightbox(i)} className="block w-full cursor-zoom-in" aria-label={`Open photo ${i + 1} of ${list.length} full screen`}>
                <SmartImage src={src} alt={`${title}, photo ${i + 1}`} priority={i === 0} wrapperClassName="aspect-[16/10]" />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
        {list.length > 1 && (
          <>
            <button className="gal-prev absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow disabled:opacity-40" aria-label="Previous photo"><ChevronLeft className="size-5" /></button>
            <button className="gal-next absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow disabled:opacity-40" aria-label="Next photo"><ChevronRight className="size-5" /></button>
          </>
        )}
        <span className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold"><Expand className="size-3.5" aria-hidden />Full screen</span>
      </div>

      {list.length > 1 && (
        <Swiper modules={[Thumbs]} onSwiper={setThumbs} spaceBetween={10} slidesPerView={4} watchSlidesProgress className="mt-3 hidden sm:block">
          {list.map((src, i) => (
            <SwiperSlide key={src + i} className={cn("cursor-pointer overflow-hidden rounded-lg border opacity-70 transition [&.swiper-slide-thumb-active]:border-ring [&.swiper-slide-thumb-active]:opacity-100")}>
              <SmartImage src={src} alt="" wrapperClassName="aspect-[4/3]" />
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <Dialog open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent side="center" className="!max-w-6xl !bg-black p-2 sm:p-4">
          <DialogTitle className="sr-only">{title} photo gallery</DialogTitle>
          {lightbox !== null && (
            <Swiper modules={[Navigation, Keyboard, A11y]} navigation keyboard initialSlide={lightbox} className="!text-white">
              {list.map((src, i) => (
                <SwiperSlide key={src + i}><SmartImage src={src} alt={`${title}, photo ${i + 1}`} wrapperClassName="aspect-[16/10] bg-black" className="!object-contain" /></SwiperSlide>
              ))}
            </Swiper>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

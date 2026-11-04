"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Button } from "@/components/ui/button";

const SLIDES = [
  { image: "/images/hero/photo.svg", title: "Light, space and a clean white wall", text: "Book cyclorama walls, daylight rooms and portrait sets by the hour, from hosts who know their light." },
  { image: "/images/hero/film.svg", title: "A stage for the story you are shooting", text: "Blackout sound stages and virtual production rooms for films, ads and music videos." },
  { image: "/images/hero/podcast.svg", title: "Record where it already sounds right", text: "Treated podcast lounges and music suites with the microphones, cameras and seating ready to go." },
];

export function HeroSlider() {
  return (
    <section aria-roledescription="carousel" aria-label="Featured studio types" className="relative">
      <Swiper
        modules={[EffectFade, Autoplay, Pagination, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={900}
        autoplay={{ delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        className="hero-swiper h-[34rem] sm:h-[38rem] lg:h-[42rem]"
        a11y={{ prevSlideMessage: "Previous slide", nextSlideMessage: "Next slide", paginationBulletMessage: "Go to slide {{index}}" }}
      >
        {SLIDES.map((s, i) => (
          <SwiperSlide key={s.image}>
            <div className="relative h-full w-full overflow-hidden bg-[#101820]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" className="absolute inset-0 size-full object-cover" fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/90 via-[#101820]/55 to-transparent" aria-hidden />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/70 via-transparent to-transparent" aria-hidden />
              {i === 0 && <div className="hero-sweep pointer-events-none absolute -left-1/4 top-0 h-[140%] w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-xl" aria-hidden />}
              <div className="container-page relative flex h-full items-center pb-28 sm:pb-24">
                <div className="max-w-2xl text-[#f6f4ef]">
                  <h1 className="!text-[clamp(2.4rem,6vw,4.5rem)]">{s.title}</h1>
                  <p className="mt-5 max-w-xl text-base text-[#f6f4ef]/85 sm:text-lg">{s.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild size="lg"><Link href="/studios">Explore Studios</Link></Button>
                    <Button asChild size="lg" variant="outline" className="border-[#f6f4ef]/60 text-[#f6f4ef] hover:bg-white/10"><Link href="/studios#host">Host Your Space</Link></Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

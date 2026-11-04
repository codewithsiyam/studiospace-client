import { HeroSlider } from "@/components/home/HeroSlider";
import { SearchBar } from "@/components/home/SearchBar";
import { FeaturedStudios } from "@/components/home/FeaturedStudios";
import { StudioMatch } from "@/components/home/StudioMatch";
import { CategorySection } from "@/components/home/CategorySection";
import { BookingSteps } from "@/components/home/BookingSteps";
import { HostGuarantee } from "@/components/home/HostGuarantee";
import { CreatorPromo } from "@/components/home/CreatorPromo";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <div className="container-page"><SearchBar /></div>
      <FeaturedStudios />
      <CategorySection />
      <StudioMatch />
      <BookingSteps />
      <HostGuarantee />
      <CreatorPromo />
      <NewsletterSection />
    </>
  );
}

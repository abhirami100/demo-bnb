import { Hero } from "@/components/home/Hero";
import { PromoBanner } from "@/components/promo/PromoBanner";
import { Intro } from "@/components/home/Intro";
import { Showcase } from "@/components/home/Showcase";
import { Collections } from "@/components/home/Collections";
import { WholesaleCta } from "@/components/home/WholesaleCta";
import { FeaturedRail } from "@/components/home/FeaturedRail";
import { WhyBnb } from "@/components/home/WhyBnb";
import { BrandStory } from "@/components/home/BrandStory";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { StoresSection } from "@/components/locations/StoresSection";
import { ContactCta } from "@/components/home/ContactCta";

/** Main home page (editorial paper + indigo). Shared by `/` and `/ar/`. */
export function HomeView() {
  return (
    <>
      <Hero />
      <PromoBanner />
      <Intro />
      <Showcase />
      <Collections />
      <WholesaleCta />
      <FeaturedRail />
      <WhyBnb />
      <BrandStory />
      <BrandMarquee />
      <StoresSection />
      <ContactCta />
    </>
  );
}

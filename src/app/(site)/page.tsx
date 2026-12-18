import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedDesigns, Features, NikahCollection, OccasionGrid, Products } from "@/components/home/HomeSections";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CtaBand } from "@/components/site/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Digital Wedding & Event Invitations | India & UAE` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <OccasionGrid />
      <FeaturedDesigns />
      <NikahCollection />
      <Features />
      <HowItWorks />
      <Products />
      <CtaBand />
    </>
  );
}

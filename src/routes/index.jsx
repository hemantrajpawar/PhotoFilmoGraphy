import { createFileRoute } from "@tanstack/react-router";
import ReelHero from "@/components/home/ReelHero";
import StatsSection from "@/components/home/StatsSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyUs from "@/components/home/WhyUs";
import GalleryPreview from "@/components/home/GalleryPreview";
import FaqSection from "@/components/home/FaqSection";
import ClosingInvite from "@/components/home/ClosingInvite";
import { heroFrames } from "@/components/home/FilmReel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Feelora Films and Photography — wedding films and portraits" },
      {
        name: "description",
        content:
          "Wedding films, pre-wedding portraits and family celebrations, photographed on location wherever the work is. A small crew per event.",
      },
      { property: "og:title", content: "Feelora Films and Photography" },
      { property: "og:description", content: "Some moments deserve a second look." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "preload", as: "image", href: heroFrames[0].src }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <ReelHero />
      <StatsSection />
      <ServicesPreview />
      <WhyUs />
      <GalleryPreview />
      <FaqSection />
      <ClosingInvite />
    </>
  );
}
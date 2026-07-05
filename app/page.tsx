import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import ExperienceStrip from "@/components/home/ExperienceStrip";
import SignatureCarousel from "@/components/home/SignatureCarousel";
import FinestGrid from "@/components/home/FinestGrid";
import BanquetCallout from "@/components/home/BanquetCallout";
import MoonPalaceStrip from "@/components/home/MoonPalaceStrip";
import HoursStrip from "@/components/home/HoursStrip";

export const metadata: Metadata = {
  title: "Hua Yuan Seafood Restaurant 花苑海鲜酒家 | Cheras Plaza, KL",
  description:
    "Luxurious Cantonese seafood, elegant private rooms, and banquet-style dining at Hua Yuan Seafood Restaurant, Cheras Plaza, Kuala Lumpur.",
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <ExperienceStrip />
      <SignatureCarousel />
      <FinestGrid />
      <BanquetCallout />
      <MoonPalaceStrip />
      <HoursStrip />
    </>
  );
}

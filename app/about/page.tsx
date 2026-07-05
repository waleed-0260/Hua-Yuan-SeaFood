import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us | Hua Yuan Seafood Restaurant 花苑海鲜酒家",
  description:
    "Discover the story of Hua Yuan Seafood Restaurant — from Hotel Caliber to the Cheras Plaza flagship, part of the Moon Palace Group.",
};

export default function AboutPage() {
  return <AboutContent />;
}

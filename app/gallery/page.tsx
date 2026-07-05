import type { Metadata } from "next";
import GalleryContent from "@/components/gallery/GalleryContent";

export const metadata: Metadata = {
  title: "Gallery | Hua Yuan Seafood Restaurant 花苑海鲜酒家",
  description: "Explore our signature dishes, live seafood, private rooms, and banquet celebrations.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}

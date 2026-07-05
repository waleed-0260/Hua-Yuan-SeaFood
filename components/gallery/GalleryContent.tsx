"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

const filters = [
  "All",
  "Signature Dishes",
  "Live Seafood",
  "Private Rooms & Events",
  "Weddings & Banquets",
  "Ambience",
] as const;

type Filter = (typeof filters)[number];

type GalleryImage = { id: number; category: Exclude<Filter, "All">; caption: string; tall?: boolean };

const images: GalleryImage[] = [
  { id: 1, category: "Signature Dishes", caption: "Signature Lobster Fried Rice", tall: true },
  { id: 2, category: "Signature Dishes", caption: "Legendary Char Siew" },
  { id: 3, category: "Live Seafood", caption: "Live tanks at the entrance" },
  { id: 4, category: "Live Seafood", caption: "Fresh tiger prawns", tall: true },
  { id: 5, category: "Private Rooms & Events", caption: "Soundproof private room" },
  { id: 6, category: "Private Rooms & Events", caption: "KTV-equipped celebration room" },
  { id: 7, category: "Weddings & Banquets", caption: "Wedding banquet hall setup", tall: true },
  { id: 8, category: "Weddings & Banquets", caption: "精选2023 Banquet Set" },
  { id: 9, category: "Ambience", caption: "Elegant dining hall" },
  { id: 10, category: "Ambience", caption: "Gold-accented interiors", tall: true },
  { id: 11, category: "Signature Dishes", caption: "Pork Stomach Soup" },
  { id: 12, category: "Live Seafood", caption: "Live crab selection" },
];

export default function GalleryContent() {
  const [active, setActive] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div className="bg-plum pb-16 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-center font-heading text-4xl font-semibold text-gold">Gallery</h1>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active === f ? "border-gold bg-gold text-plum font-medium" : "border-gold/30 text-ivory/70 hover:border-gold/60"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.button
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setLightbox(img)}
                className={`group relative block w-full overflow-hidden rounded-lg ${img.tall ? "h-72" : "h-48"}`}
              >
                <PlaceholderImage variant="dark" className="h-full w-full" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-plum/80 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-left text-xs text-ivory">{img.caption}</span>
                </div>
                <div className="absolute inset-0 bg-gold/0 transition-colors group-hover:bg-gold/10" />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="gold-border relative max-w-lg overflow-hidden rounded-xl bg-plum"
              onClick={(e) => e.stopPropagation()}
            >
              <PlaceholderImage variant="dark" className="h-80 w-full" />
              <div className="flex items-center justify-between p-4">
                <span className="text-ivory">{lightbox.caption}</span>
                <button onClick={() => setLightbox(null)} className="text-ivory/60 hover:text-gold">
                  <X className="size-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

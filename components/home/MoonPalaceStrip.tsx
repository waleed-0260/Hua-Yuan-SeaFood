"use client";

import { motion } from "framer-motion";
import { restaurantInfo } from "@/lib/data/info";

export default function MoonPalaceStrip() {
  return (
    <section className="bg-ivory py-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl px-4 text-center"
      >
        <div className="gold-divider mx-auto mb-6 w-24" />
        <p className="text-plum/70">
          Part of the{" "}
          <a href={restaurantInfo.moonPalaceUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-plum underline decoration-gold underline-offset-4 hover:text-gold">
            Moon Palace Group
          </a>{" "}
          — 5 Restaurants across KL & Puchong
        </p>
      </motion.div>
    </section>
  );
}

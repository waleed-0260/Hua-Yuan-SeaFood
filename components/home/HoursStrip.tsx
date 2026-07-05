"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { restaurantInfo } from "@/lib/data/info";

export default function HoursStrip() {
  return (
    <section className="bg-plum py-10 text-center text-ivory">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-2xl flex-col items-center gap-2 px-4"
      >
        <Clock className="size-6 text-gold" />
        <p className="font-heading text-lg">{restaurantInfo.hours}</p>
        <p className="text-sm text-blush-light">Walk-ins welcome for daily dining — private rooms by appointment.</p>
      </motion.div>
    </section>
  );
}

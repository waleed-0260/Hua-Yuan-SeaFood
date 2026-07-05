"use client";

import { motion } from "framer-motion";
import { Fish, DoorClosed, Users, UtensilsCrossed } from "lucide-react";

const experiences = [
  { icon: Fish, title: "Live Seafood from the Tank", description: "Garoupa, tiger prawns, crab and lobster — fresh daily." },
  { icon: DoorClosed, title: "Soundproof Private Rooms", description: "KTV-equipped rooms for celebrations that call for privacy." },
  { icon: Users, title: "Wedding & Banquet Packages", description: "Curated set menus for weddings and corporate events." },
  { icon: UtensilsCrossed, title: "Generous Cantonese Portions", description: "Famously generous servings, family-style." },
];

export default function ExperienceStrip() {
  return (
    <section className="bg-ivory py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-semibold text-plum">The Hua Yuan Experience</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-xl border border-gold/20 bg-white p-6 text-center shadow-sm"
            >
              <exp.icon className="size-8 text-gold" strokeWidth={1.5} />
              <h3 className="font-heading text-lg font-semibold text-plum">{exp.title}</h3>
              <p className="text-sm text-plum/60">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

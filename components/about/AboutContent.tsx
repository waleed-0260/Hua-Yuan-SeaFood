"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Crown, Fish, DoorClosed, Heart } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { moonPalaceGroup, occasions } from "@/lib/data/info";

const pillars = [
  { icon: Crown, title: "Established Cantonese Legacy", description: "Decades of Cantonese banquet expertise, from Hotel Caliber to Cheras Plaza." },
  { icon: Fish, title: "Live Seafood Tanks", description: "Garoupa, prawns, crab and lobster on display, fresh from the tank to your table." },
  { icon: DoorClosed, title: "Private Soundproof KTV Rooms", description: "Elegant rooms for gatherings that call for privacy and celebration." },
  { icon: Heart, title: "Wedding & Banquet Expertise", description: "Trusted by Cheras families for weddings, reunions, and milestone events." },
];

const reviews = [
  "\"The char siew is as good as the legendary Imbi Overseas — exceptional.\"",
  "\"Pork stomach soup was outstanding, with a great balance of flavour.\"",
  "\"Steamed fish was very well cooked, sauce really tasty.\"",
  "\"Service was attentive from the Manager down to the waitresses.\"",
];

export default function AboutContent() {
  return (
    <>
      <section className="bg-plum py-20 text-center text-ivory">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mx-auto max-w-3xl px-4">
          <h1 className="font-heading text-4xl font-semibold text-gold">Our Story</h1>
          <p className="mt-4 text-lg text-ivory/85">
            花苑 — &ldquo;Flower Garden&rdquo; — one of Cheras&apos;s most established Cantonese seafood restaurants.
          </p>
        </motion.div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-heading text-2xl font-semibold text-plum">From Hotel Caliber to Cheras Plaza</h2>
            <p className="mt-4 text-plum/70">
              Hua Yuan Seafood originally operated for many years at Hotel Caliber in Cheras Business Centre, building a loyal
              following for its Cantonese seafood and warm hospitality. The relocation to the larger, newly renovated Cheras
              Plaza brought a much bigger dining hall, more private rooms, and live seafood tanks displayed proudly at the entrance.
            </p>
            <p className="mt-4 text-plum/70">
              The name 花苑 evokes elegance, beauty, and refinement — a fitting identity for a restaurant that hosts weddings,
              corporate dinners, and family reunion banquets. Portions here are famously generous, and service is exceptionally
              attentive, from the Manager down to every waitress on the floor.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <PlaceholderImage variant="light" className="h-full min-h-[280px] w-full rounded-xl" />
          </motion.div>
        </div>
      </section>

      <section className="bg-plum py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-gold">What Makes Us Exceptional</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-gold/20 bg-plum-light/40 p-6 text-center text-ivory"
              >
                <pillar.icon className="mx-auto size-8 text-gold" strokeWidth={1.5} />
                <h3 className="mt-3 font-heading text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm text-ivory/70">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-plum">A Setting for Every Occasion</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {occasions.map((occ, i) => (
              <motion.div
                key={occ.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="overflow-hidden rounded-xl border border-gold/20 bg-white shadow-sm"
              >
                <PlaceholderImage variant="light" className="h-36 w-full" />
                <div className="p-4">
                  <h3 className="font-heading text-lg font-semibold text-plum">{occ.title}</h3>
                  <p className="mt-1 text-sm text-plum/60">{occ.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum py-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-gold">Moon Palace Group</h2>
          <p className="mt-2 text-center text-ivory/70">Hua Yuan Seafood is proud to be part of a group of 5 restaurants across KL & Puchong.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {moonPalaceGroup.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl border border-gold/20 bg-plum-light/40 p-4 text-center"
              >
                <h3 className="font-heading font-semibold text-gold">{r.name}</h3>
                <p className="mt-1 text-xs text-ivory/60">{r.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-plum">What Our Guests Say</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <motion.blockquote
                key={r}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="gold-border rounded-xl bg-white p-5 text-sm italic text-plum/70 shadow-sm"
              >
                {r}
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-gold">Glimpses of Hua Yuan</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <PlaceholderImage key={i} variant="dark" className="aspect-square rounded-lg" />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="font-medium text-gold underline underline-offset-4 hover:text-gold-light">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

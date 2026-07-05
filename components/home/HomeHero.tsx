"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[65vh] flex-col items-center justify-center overflow-hidden bg-plum pt-20 text-center text-ivory">
      <div className="candlelight absolute inset-0" />
      <PlaceholderImage variant="dark" className="absolute inset-0 -z-10 opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-3xl px-4"
      >
        <p className="mb-3 text-sm tracking-[0.3em] text-blush-light uppercase">Cheras Plaza · Kuala Lumpur</p>
        <h1 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          花苑海鲜酒家
          <br />
          <span className="text-gold">Where Every Occasion Becomes a Feast.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/85">
          Luxurious Cantonese Seafood · Private Event Rooms · Cheras Plaza, KL
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-gold text-plum hover:bg-gold-light"
            nativeButton={false}
            render={<Link href="/reservation" />}
          >
            Book a Private Room
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-gold text-gold hover:bg-gold/10"
            nativeButton={false}
            render={<Link href="/menu" />}
          >
            View Menu
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 mx-4 mt-10 max-w-2xl rounded-lg border border-gold/30 bg-plum-light/60 px-6 py-3 text-sm text-ivory/90"
      >
        We welcome walk-in guests daily from 11:30 AM — no reservations required for general dining.
        Private rooms available by appointment.
      </motion.div>
    </section>
  );
}

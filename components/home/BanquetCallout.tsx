"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BanquetCallout() {
  return (
    <section className="candlelight bg-plum py-16 text-center text-ivory">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl px-4"
      >
        <Crown className="mx-auto size-10 text-gold" strokeWidth={1.5} />
        <h2 className="mt-4 font-heading text-3xl font-semibold text-gold">精选 Banquet Set</h2>
        <p className="mt-3 text-lg text-ivory/85">
          MYR 1,000 for the finest celebration. Contact us to arrange your bespoke banquet.
        </p>
        <Button
          className="mt-6 bg-gold text-plum hover:bg-gold-light"
          nativeButton={false}
          render={<Link href="/reservation" />}
        >
          Contact Our Events Team
        </Button>
      </motion.div>
    </section>
  );
}

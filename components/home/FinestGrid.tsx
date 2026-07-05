"use client";

import { motion } from "framer-motion";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

const finest = [
  { name: "Lobster Fried Rice", description: "Our most-recommended dish — fragrant rice piled high with fresh lobster." },
  { name: "Legendary Char Siew", description: "House-roasted BBQ pork, praised as good as the legends of Imbi." },
  { name: "Steamed Fresh Fish", description: "Straight from our tanks, steamed with a superior soy sauce." },
  { name: "Pork Stomach Soup", description: "An outstanding, perfectly balanced traditional comfort soup." },
];

export default function FinestGrid() {
  return (
    <section className="bg-ivory py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-semibold text-plum">Our Finest</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {finest.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="gold-border overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <PlaceholderImage variant="light" className="h-56 w-full" />
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-plum">{dish.name}</h3>
                <p className="mt-2 text-sm text-plum/60">{dish.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

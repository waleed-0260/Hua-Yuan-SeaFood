"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { signatureDishes, findMenuItem } from "@/lib/data/menu";
import DishCard from "@/components/menu/DishCard";

export default function SignatureCarousel() {
  const constraintsRef = useRef(null);
  const dishes = signatureDishes.map((id) => findMenuItem(id)).filter(Boolean);

  return (
    <section className="bg-plum py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-semibold text-gold">Signature Dishes</h2>
        <p className="mt-2 text-center text-sm text-ivory/60">Drag to explore our most-loved dishes</p>

        <motion.div ref={constraintsRef} className="mt-10 overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={constraintsRef}
            className="flex cursor-grab gap-6 active:cursor-grabbing"
          >
            {dishes.map((dish) => (
              <div key={dish!.id} className="w-72 shrink-0">
                <DishCard item={dish!} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { menuCategories } from "@/lib/data/menu";
import DishCard from "@/components/menu/DishCard";

export default function MenuContent() {
  return (
    <div className="bg-ivory pb-16 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center font-heading text-4xl font-semibold text-plum"
        >
          Our Menu
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 flex max-w-2xl items-center gap-2 rounded-lg border border-gold/30 bg-white px-4 py-3 text-sm text-plum/80"
        >
          <UtensilsCrossed className="size-4 shrink-0 text-gold" />
          We are a walk-in restaurant for daily dining. Come anytime from 11:30 AM!
        </motion.div>

        <Tabs defaultValue={menuCategories[0].id} className="mt-10">
          <div className="sticky top-16 z-20 -mx-4 overflow-x-auto bg-ivory/95 px-4 py-3 backdrop-blur-sm sm:mx-0 sm:rounded-lg">
            <TabsList variant="line" className="flex-nowrap gap-1 whitespace-nowrap">
              {menuCategories.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id} className="px-3 py-1.5 text-plum data-active:text-gold">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {menuCategories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <DishCard key={item.id} item={item} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

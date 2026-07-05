"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import MarketPriceModal from "@/components/cart/MarketPriceModal";
import BanquetInquiryModal from "@/components/cart/BanquetInquiryModal";
import { useCartStore } from "@/lib/store/cartStore";
import type { MenuItem } from "@/lib/data/menu";

export default function DishCard({ item }: { item: MenuItem }) {
  const addItem = useCartStore((s) => s.addItem);
  const [marketOpen, setMarketOpen] = useState(false);
  const [banquetOpen, setBanquetOpen] = useState(false);

  function handleAdd() {
    addItem({ id: item.id, name: item.name, price: item.price, isMarketPrice: false });
    toast.success("Added to your order!");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="flex flex-col overflow-hidden rounded-xl border border-gold/20 bg-white shadow-sm transition-shadow hover:shadow-[0_0_24px_rgba(212,175,55,0.25)]"
    >
      <PlaceholderImage variant="light" className="h-40 w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-plum">{item.name}</h3>
            {item.nameCn && <p className="text-xs text-plum/50">{item.nameCn}</p>}
          </div>
        </div>
        {item.badges && item.badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.badges.map((badge) => (
              <Badge key={badge} className="bg-gold/15 text-plum">
                {badge}
              </Badge>
            ))}
          </div>
        )}
        <p className="flex-1 text-sm text-plum/70">{item.description}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-heading text-lg font-semibold text-plum">
            {item.isBanquetSet
              ? item.price
                ? `RM ${item.price.toFixed(2)}`
                : "Contact for Pricing"
              : item.isMarketPrice
              ? "Market Price"
              : `RM ${item.price?.toFixed(2)}`}
          </span>
          {item.isBanquetSet ? (
            <Button size="sm" className="bg-gold text-plum hover:bg-gold-light" onClick={() => setBanquetOpen(true)}>
              Contact to Book
            </Button>
          ) : item.isMarketPrice ? (
            <Button size="sm" className="bg-gold text-plum hover:bg-gold-light" onClick={() => setMarketOpen(true)}>
              Add to Order
            </Button>
          ) : (
            <Button size="sm" className="bg-gold text-plum hover:bg-gold-light" onClick={handleAdd}>
              Add to Order
            </Button>
          )}
        </div>
      </div>

      <MarketPriceModal item={item} open={marketOpen} onOpenChange={setMarketOpen} />
      <BanquetInquiryModal item={item} open={banquetOpen} onOpenChange={setBanquetOpen} />
    </motion.div>
  );
}

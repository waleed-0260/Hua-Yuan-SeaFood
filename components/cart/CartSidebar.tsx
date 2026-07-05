"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, UtensilsCrossed } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { useCartStore } from "@/lib/store/cartStore";
import CheckoutModal from "@/components/cart/CheckoutModal";

export default function CartSidebar() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal, instructions, setInstructions } =
    useCartStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
        <SheetContent side="right" className="bg-ivory p-0">
          <SheetHeader className="border-b border-gold/20 bg-plum text-ivory">
            <SheetTitle className="text-gold">Your Order</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-16 text-center text-plum/60">
                <UtensilsCrossed className="size-10 text-gold" />
                <p>Your feast awaits — add dishes from our menu!</p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-3 border-b border-gold/10 py-3"
                  >
                    <PlaceholderImage variant="light" className="size-16 shrink-0 rounded-md" />
                    <div className="flex flex-1 flex-col">
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className="text-xs text-plum/60">
                        {item.isMarketPrice || item.price === null
                          ? "Market Price"
                          : `RM ${item.price.toFixed(2)}`}
                      </span>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="flex size-6 items-center justify-center rounded border border-gold/40 hover:bg-gold/10"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="text-sm">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="flex size-6 items-center justify-center rounded border border-gold/40 hover:bg-gold/10"
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-plum/40 hover:text-destructive"
                          aria-label="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {items.length > 0 && (
            <div className="space-y-3 border-t border-gold/20 px-4 py-4">
              <Textarea
                placeholder="Special instructions (allergies, spice level, etc.)"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="text-sm"
              />
              <div className="flex items-center justify-between text-sm font-medium">
                <span>Subtotal</span>
                <span>RM {subtotal().toFixed(2)}</span>
              </div>
              <p className="text-xs text-plum/50">
                10% service charge and 6% SST applies. Market-priced items billed at prevailing rates.
              </p>
            </div>
          )}

          <SheetFooter className="border-t border-gold/20">
            <Button
              className="w-full bg-gold text-plum hover:bg-gold-light"
              disabled={items.length === 0}
              onClick={() => setCheckoutOpen(true)}
            >
              Place Order
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}

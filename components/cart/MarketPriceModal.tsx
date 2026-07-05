"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cartStore";
import { toast } from "sonner";
import type { MenuItem } from "@/lib/data/menu";

type MarketPriceModalProps = {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function MarketPriceModal({ item, open, onOpenChange }: MarketPriceModalProps) {
  const addItem = useCartStore((s) => s.addItem);

  if (!item) return null;

  function handleAdd() {
    if (!item) return;
    addItem({ id: item.id, name: item.name, price: null, isMarketPrice: true });
    toast.success("Added to your order!");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>
            This is a live, market-priced item. The final price depends on the day&apos;s catch and weight,
            and will be confirmed by our staff before serving.
          </DialogDescription>
        </DialogHeader>
        <Button className="w-full bg-gold text-plum hover:bg-gold-light" onClick={handleAdd}>
          Add to Order at Market Price
        </Button>
      </DialogContent>
    </Dialog>
  );
}

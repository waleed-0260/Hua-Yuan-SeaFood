"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCartStore } from "@/lib/store/cartStore";

type CheckoutModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  const { clearCart, closeCart } = useCartStore();
  const [diningType, setDiningType] = useState<"dine-in" | "takeaway">("dine-in");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);

  function handleConfirm() {
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onOpenChange(false);
      closeCart();
      clearCart();
      setName("");
      setPhone("");
      setNotes("");
    }, 1800);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="size-14 text-gold" strokeWidth={1.5} />
              </motion.div>
              <p className="font-heading text-xl text-plum">Order Placed!</p>
              <p className="text-sm text-plum/60">We&apos;ll have your feast ready shortly.</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <DialogHeader>
                <DialogTitle>Complete Your Order</DialogTitle>
                <DialogDescription>Let us know how to prepare your order.</DialogDescription>
              </DialogHeader>

              <div className="mt-4 space-y-4">
                <div className="flex gap-2">
                  {(["dine-in", "takeaway"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setDiningType(type)}
                      className={`flex-1 rounded-lg border px-3 py-2 text-sm capitalize transition-colors ${
                        diningType === type
                          ? "border-gold bg-gold/10 text-plum font-medium"
                          : "border-border text-plum/60"
                      }`}
                    >
                      {type.replace("-", " ")}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="checkout-name">Name</Label>
                  <Input id="checkout-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="checkout-phone">Phone</Label>
                  <Input id="checkout-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="012-3456789" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="checkout-notes">Notes (optional)</Label>
                  <Textarea id="checkout-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Anything else we should know?" />
                </div>

                <Button
                  className="w-full bg-gold text-plum hover:bg-gold-light"
                  disabled={!name || !phone}
                  onClick={handleConfirm}
                >
                  Confirm Order
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

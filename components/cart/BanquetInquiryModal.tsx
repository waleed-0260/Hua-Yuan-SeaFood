"use client";

import { Phone, AtSign } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { restaurantInfo } from "@/lib/data/info";
import type { MenuItem } from "@/lib/data/menu";

type BanquetInquiryModalProps = {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function BanquetInquiryModal({ item, open, onOpenChange }: BanquetInquiryModalProps) {
  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Interested in {item.name}?</DialogTitle>
          <DialogDescription>
            Banquet sets are curated for your event and confirmed directly with our events team.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {restaurantInfo.phones.map((phone, i) => (
            <a
              key={phone}
              href={restaurantInfo.phoneLinks[i]}
              className="flex items-center gap-2 rounded-lg border border-gold/30 px-3 py-2 text-sm hover:bg-gold/10"
            >
              <Phone className="size-4 text-gold" /> {phone}
            </a>
          ))}
          <a
            href={restaurantInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-gold/30 px-3 py-2 text-sm hover:bg-gold/10"
          >
            <AtSign className="size-4 text-gold" /> DM us {restaurantInfo.instagram}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

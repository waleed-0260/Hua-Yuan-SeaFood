import Link from "next/link";
import { MapPin, Phone, Clock, AtSign, Globe } from "lucide-react";
import { restaurantInfo } from "@/lib/data/info";

export default function Footer() {
  return (
    <footer className="bg-plum text-ivory">
      <div className="gold-divider" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h3 className="font-heading text-xl font-semibold text-gold">Hua Yuan Seafood Restaurant</h3>
          <p className="mt-1 text-sm text-blush-light">花苑海鲜酒家</p>
          <p className="mt-4 flex items-start gap-2 text-sm text-ivory/80">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
            {restaurantInfo.address}
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg text-gold">Contact & Hours</h4>
          <div className="mt-3 space-y-1.5 text-sm text-ivory/80">
            {restaurantInfo.phones.map((phone, i) => (
              <a
                key={phone}
                href={restaurantInfo.phoneLinks[i]}
                className="flex items-center gap-2 hover:text-gold"
              >
                <Phone className="size-4 text-gold" />
                {phone}
              </a>
            ))}
            <p className="mt-2 flex items-center gap-2">
              <Clock className="size-4 text-gold" />
              {restaurantInfo.hours}
            </p>
            <p className="text-xs text-blush-light">
              Walk-ins welcome — no reservations needed for daily dining.
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg text-gold">Follow & Group</h4>
          <div className="mt-3 space-y-2 text-sm text-ivory/80">
            <a href={restaurantInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold">
              <AtSign className="size-4 text-gold" /> {restaurantInfo.instagram}
            </a>
            <a href={restaurantInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold">
              <Globe className="size-4 text-gold" /> {restaurantInfo.facebook}
            </a>
            <a href={restaurantInfo.moonPalaceUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-gold">
              Part of the Moon Palace Group
            </a>
            <a href={restaurantInfo.linktree} target="_blank" rel="noopener noreferrer" className="block hover:text-gold">
              linktr.ee/moonpalacegroup
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gold/20 py-4 text-center text-xs text-ivory/60">
        © {new Date().getFullYear()} Hua Yuan Seafood Restaurant — Moon Palace Group
      </div>
    </footer>
  );
}

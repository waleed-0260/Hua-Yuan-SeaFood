"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, AtSign, Globe, Fish } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { restaurantInfo } from "@/lib/data/info";

const hoursRows = [
  { day: "Monday – Sunday", session: "Lunch & Dinner", time: "11:30 AM onwards" },
];

export default function ContactContent() {
  return (
    <div className="bg-ivory pb-16 pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center font-heading text-4xl font-semibold text-plum"
        >
          Visit Us
        </motion.h1>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-gold/20 bg-white p-4 shadow-sm">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-plum">{restaurantInfo.address}</p>
                <a href={restaurantInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold underline underline-offset-4 hover:text-gold-light">
                  Get Directions
                </a>
              </div>
            </div>

            {restaurantInfo.phones.map((phone, i) => (
              <a key={phone} href={restaurantInfo.phoneLinks[i]} className="flex items-center gap-3 rounded-xl border border-gold/20 bg-white p-4 shadow-sm hover:border-gold/50">
                <Phone className="size-5 text-gold" /> {phone}
              </a>
            ))}

            <div className="rounded-xl border border-gold/20 bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center gap-2 font-medium text-plum">
                <Clock className="size-5 text-gold" /> Walk-In Hours
              </div>
              <table className="w-full text-sm text-plum/70">
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.day} className="border-t border-gold/10">
                      <td className="py-2">{row.day}</td>
                      <td className="py-2">{row.session}</td>
                      <td className="py-2 text-right">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="gold-border rounded-xl bg-plum p-4 text-center text-ivory"
            >
              No reservations for general dining — walk in anytime from 11:30 AM!
            </motion.div>

            <div className="flex items-center gap-2 text-sm text-plum/60">
              <Fish className="size-4 text-gold" /> Live seafood tanks visible at the entrance
            </div>

            <div className="flex gap-4 pt-2">
              <a href={restaurantInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-plum hover:text-gold">
                <AtSign className="size-5 text-gold" /> {restaurantInfo.instagram}
              </a>
              <a href={restaurantInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-plum hover:text-gold">
                <Globe className="size-5 text-gold" /> {restaurantInfo.facebook}
              </a>
            </div>
            <div className="text-sm text-plum/60">
              <a href={restaurantInfo.moonPalaceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">moonpalace.com.my</a>
              {" · "}
              <a href={restaurantInfo.linktree} target="_blank" rel="noopener noreferrer" className="hover:text-gold">linktr.ee/moonpalacegroup</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <PlaceholderImage variant="light" className="h-full min-h-[420px] w-full rounded-xl" label="Map" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

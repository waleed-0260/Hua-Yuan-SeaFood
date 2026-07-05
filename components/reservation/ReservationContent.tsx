"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Phone, AtSign, Clock, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { restaurantInfo } from "@/lib/data/info";

const eventTypes = ["Wedding Banquet", "Corporate Dinner", "Birthday Celebration", "Family Reunion", "Other"];
const roomPreferences = ["Ground Floor Hall", "Private Room"];
const budgetRanges = ["Below RM 3,000", "RM 3,000 – RM 6,000", "RM 6,000 – RM 10,000", "Above RM 10,000"];

export default function ReservationContent() {
  const [submitted, setSubmitted] = useState(false);
  const [banquetInterest, setBanquetInterest] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-ivory pb-16 pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="gold-border rounded-xl bg-plum p-6 text-center text-ivory"
        >
          <h1 className="font-heading text-2xl font-semibold text-gold">Walk-In Welcome</h1>
          <p className="mt-2 text-ivory/85">
            For daily dining (lunch &amp; dinner), we welcome walk-ins from 11:30 AM — no booking needed.
            Simply come in and our team will seat you.
          </p>
        </motion.div>

        <div className="gold-divider my-10" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center font-heading text-3xl font-semibold text-plum"
        >
          Planning a Special Occasion?
        </motion.h2>
        <p className="mt-2 text-center text-plum/60">
          Private Dining &amp; Events — tell us about your celebration and our events team will follow up.
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="gold-border rounded-xl bg-white p-6 shadow-sm"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 py-12 text-center"
                >
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
                    <CheckCircle className="size-14 text-gold" strokeWidth={1.5} />
                  </motion.div>
                  <p className="font-heading text-xl text-plum">Inquiry Received!</p>
                  <p className="text-sm text-plum/60">Our events team will contact you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" required placeholder="Your name" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" required placeholder="012-3456789" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@email.com" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label>Event Type</Label>
                      <Select>
                        <SelectTrigger className="w-full"><SelectValue placeholder="Select event type" /></SelectTrigger>
                        <SelectContent>
                          {eventTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="date">Date</Label>
                      <Input id="date" type="date" />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="pax">Estimated Pax</Label>
                      <Input id="pax" type="number" min={1} placeholder="e.g. 20" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Room Preference</Label>
                      <Select>
                        <SelectTrigger className="w-full"><SelectValue placeholder="Select preference" /></SelectTrigger>
                        <SelectContent>
                          {roomPreferences.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Budget Range</Label>
                    <Select>
                      <SelectTrigger className="w-full"><SelectValue placeholder="Select budget range" /></SelectTrigger>
                      <SelectContent>
                        {budgetRanges.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="requirements">Special Requirements</Label>
                    <Textarea id="requirements" placeholder="Dietary needs, decor requests, etc." />
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="banquet-interest"
                      checked={banquetInterest}
                      onCheckedChange={(checked) => setBanquetInterest(checked === true)}
                    />
                    <Label htmlFor="banquet-interest" className="font-normal">
                      Interested in our 精选 Banquet Set (MYR 1,000)?
                    </Label>
                  </div>

                  <Button type="submit" className="w-full bg-gold text-plum hover:bg-gold-light">
                    Submit Inquiry
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="rounded-xl border border-gold/20 bg-plum p-5 text-ivory">
              <h3 className="font-heading text-lg text-gold">Prefer to Call?</h3>
              <div className="mt-3 space-y-2 text-sm">
                {restaurantInfo.phones.map((phone, i) => (
                  <a key={phone} href={restaurantInfo.phoneLinks[i]} className="flex items-center gap-2 hover:text-gold">
                    <Phone className="size-4 text-gold" /> {phone}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-gold/20 bg-plum p-5 text-ivory">
              <h3 className="font-heading text-lg text-gold">DM Us on Instagram</h3>
              <a href={restaurantInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm hover:text-gold">
                <AtSign className="size-4 text-gold" /> {restaurantInfo.instagram}
              </a>
              <p className="mt-2 text-xs text-ivory/60">DM us to check private room availability.</p>
            </div>
            <p className="px-1 text-xs text-plum/50">
              Our events team will contact you within 24 hours to discuss your requirements.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col items-center gap-2 rounded-xl border border-gold/20 bg-white p-6 text-center shadow-sm"
        >
          <div className="flex items-center gap-2 text-plum">
            <Clock className="size-4 text-gold" /> Daily walk-in dining from 11:30 AM
          </div>
          <div className="flex items-center gap-2 text-plum/70">
            <MapPin className="size-4 text-gold" /> Ground Floor, Cheras Plaza
          </div>
        </motion.div>
      </div>
    </div>
  );
}

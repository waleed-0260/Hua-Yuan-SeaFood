import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact | Hua Yuan Seafood Restaurant 花苑海鲜酒家",
  description: "Visit Hua Yuan Seafood Restaurant at Cheras Plaza, KL — walk-ins welcome daily from 11:30 AM.",
};

export default function ContactPage() {
  return <ContactContent />;
}

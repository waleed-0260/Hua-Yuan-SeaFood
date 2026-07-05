import type { Metadata } from "next";
import ReservationContent from "@/components/reservation/ReservationContent";

export const metadata: Metadata = {
  title: "Private Dining & Events | Hua Yuan Seafood Restaurant 花苑海鲜酒家",
  description:
    "Plan your wedding banquet, corporate dinner, or family celebration at Hua Yuan Seafood Restaurant's private event rooms.",
};

export default function ReservationPage() {
  return <ReservationContent />;
}

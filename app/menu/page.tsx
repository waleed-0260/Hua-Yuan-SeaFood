import type { Metadata } from "next";
import MenuContent from "@/components/menu/MenuContent";

export const metadata: Metadata = {
  title: "Menu | Hua Yuan Seafood Restaurant 花苑海鲜酒家",
  description: "Explore our Cantonese seafood menu — live seafood, signature roasts, banquet sets, and more.",
};

export default function MenuPage() {
  return <MenuContent />;
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cartStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Private Dining & Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const openCart = useCartStore((s) => s.openCart);
  const count = useCartStore((s) => s.count());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-40 w-full transition-colors duration-500 ${
        scrolled ? "bg-plum/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="font-heading text-2xl font-semibold text-gold">Hua Yuan</span>
          <span className="text-[11px] tracking-widest text-blush-light">花苑海鲜酒家</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative pb-1 text-sm font-medium text-ivory/90 transition-colors hover:text-gold ${
                pathname === link.href ? "text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-ivory hover:text-gold"
            onClick={openCart}
            aria-label="Open cart"
          >
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-plum"
              >
                {count}
              </motion.span>
            )}
          </Button>

          <Button
            className="hidden bg-gold text-plum hover:bg-gold-light lg:inline-flex"
            nativeButton={false}
            render={<Link href="/reservation" />}
          >
            Book Private Room
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-ivory hover:text-gold lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="bg-plum">
          <SheetHeader>
            <SheetTitle className="text-gold">花苑海鲜酒家</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-4 px-4">
            {navLinks.map((link) => (
              <SheetClose
                key={link.href}
                nativeButton={false}
                render={<Link href={link.href} />}
                className="text-lg font-medium text-ivory hover:text-gold"
              >
                {link.label}
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}

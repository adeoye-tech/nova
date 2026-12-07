
"use client";

import Link from "next/link";
import { useCart } from "@/components/shop/CartProvider";
import { useWishlist } from "@/components/shop/WishlistProvider";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop all", href: "/shop" },
  { label: "Collections", href: "/categories" },
  { label: "Our story", href: "/#story" },
];

export default function Navbar() {
  const { cartCount } = useCart();
  const { items } = useWishlist();

  const formattedCount = String(cartCount).padStart(2, "0");
  const wishlistCount = String(items.length).padStart(2, "0");

  return (
    <header className="relative z-30 border-b border-[#20251f]/15 bg-[#f2efe7] text-[#20251f]">
      <div className="flex items-center justify-between gap-3 px-4 py-5 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-12">
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="NOVA homepage"
          className="shrink-0 font-editorial text-3xl font-bold tracking-[-0.08em] sm:text-4xl md:justify-self-center"
        >
          NOVA<span className="text-[#b94b37]">.</span>
        </Link>

        <div className="flex items-center justify-end gap-2 sm:gap-4 md:gap-5">
          <Link
            href="/account"
            className="hidden text-[9px] uppercase tracking-wider sm:block md:text-[11px] md:tracking-[0.12em]"
          >
            Account
          </Link>

          <Link
            href="/wishlist"
            className="whitespace-nowrap text-[8px] uppercase tracking-wider sm:text-[10px] md:text-[11px] md:tracking-[0.12em]"
          >
            Wishlist ({wishlistCount})
          </Link>

          <Link
            href="/cart"
            className="whitespace-nowrap text-[8px] uppercase tracking-wider sm:text-[10px] md:text-[11px] md:tracking-[0.12em]"
          >
            Bag ({formattedCount})
          </Link>
        </div>
      </div>

      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-[#20251f]/10 px-3 py-3 sm:gap-x-7 lg:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="nav-link whitespace-nowrap text-[9px]"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

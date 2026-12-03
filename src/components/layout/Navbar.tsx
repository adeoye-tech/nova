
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
      <div className="grid grid-cols-2 items-center px-6 py-5 md:grid-cols-[1fr_auto_1fr] md:px-12">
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
          className="justify-self-start font-editorial text-4xl font-bold tracking-[-0.08em] md:justify-self-center"
        >
          NOVA<span className="text-[#b94b37]">.</span>
        </Link>

        <div className="flex items-center justify-self-end gap-3 md:gap-5">
          <Link href="/login" className="nav-link hidden sm:block">
            Account
          </Link>

          <Link href="/wishlist" className="nav-link">
            Wishlist ({wishlistCount})
          </Link>

          <Link href="/cart" className="nav-link">
            Bag ({formattedCount})
          </Link>
        </div>
      </div>

      <nav className="flex items-center justify-center gap-6 overflow-x-auto border-t border-[#20251f]/10 px-4 py-3 lg:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="nav-link shrink-0 text-xs"
          >
            {link.label}
          </Link>
        ))}

        <Link href="/wishlist" className="nav-link shrink-0 text-xs">
          Wishlist ({wishlistCount})
        </Link>
      </nav>
    </header>
  );
}

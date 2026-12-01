
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="relative z-20 flex items-center justify-between border-b border-[#20251f]/15 bg-[#f2efe7] px-6 py-5 text-[#20251f] md:px-12">
      <nav className="hidden items-center gap-8 md:flex">
        <Link href="/shop" className="nav-link">
          Shop all
        </Link>

       <Link href="/categories" className="nav-link">
  Collections
</Link>

        <Link href="/#story" className="nav-link">
          Our story
        </Link>
      </nav>

      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 font-editorial text-4xl font-bold tracking-[-0.08em]"
      >
        NOVA<span className="text-[#b94b37]">.</span>
      </Link>

      <div className="ml-auto flex items-center gap-5">
        <Link href="/login" className="nav-link hidden sm:block">
          Account
        </Link>

        <Link href="/cart" className="nav-link">
          Bag (00)
        </Link>
      </div>
    </header>
  );
}

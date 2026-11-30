
export default function Navbar() {
  return (
    <header className="relative z-20 flex items-center justify-between border-b border-[#20251f]/15 px-6 py-5 md:px-12">
      <nav className="hidden items-center gap-8 md:flex">
        <a href="#collection" className="nav-link">Shop all</a>
        <a href="#categories" className="nav-link">Collections</a>
        <a href="#story" className="nav-link">Our story</a>
      </nav>

      <a
        href="#home"
        className="absolute left-1/2 -translate-x-1/2 font-editorial text-4xl font-bold tracking-[-0.08em]"
      >
        NOVA<span className="text-[#b94b37]">.</span>
      </a>

      <div className="ml-auto flex items-center gap-5">
        <a href="#collection" className="nav-link hidden sm:block">
          Account
        </a>
        <a href="#collection" className="nav-link">
          Bag (00)
        </a>
      </div>
    </header>
  );
}

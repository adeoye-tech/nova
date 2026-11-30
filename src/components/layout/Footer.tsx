
export default function Footer() {
  return (
    <footer className="bg-[#20251f] px-6 py-12 text-[#f2efe7] md:px-12">
      <div className="flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <h2 className="font-editorial text-6xl font-bold tracking-[-0.08em]">
            NOVA<span className="text-[#d8e76a]">.</span>
          </h2>
          <p className="mt-3 text-[10px] tracking-[0.2em] text-white/50">
            OBJECTS OF EXPRESSION.
          </p>
        </div>

        <div className="flex gap-16">
          <div className="flex flex-col gap-4 text-[10px] tracking-wider">
            <span className="mb-2 text-[#d8e76a]">EXPLORE</span>
            <a href="#collection">Shop</a>
            <a href="#categories">Collections</a>
            <a href="#story">About NOVA</a>
          </div>

          <div className="flex flex-col gap-4 text-[10px] tracking-wider">
            <span className="mb-2 text-[#d8e76a]">CONNECT</span>
            <a href="mailto:hello@nova.example">Contact</a>
            <a href="#home">Instagram</a>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/20 pt-6 text-[9px] tracking-wider text-white/50">
        <span>© 2026 NOVA. ALL RIGHTS RESERVED.</span>
        <span>MADE FOR THE DIFFERENT.</span>
      </div>
    </footer>
  );
}

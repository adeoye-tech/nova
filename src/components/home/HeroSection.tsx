
export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative mx-3 mt-3 min-h-[570px] overflow-hidden bg-[#20251f] md:mx-6 md:min-h-[680px]"
    >
      <div className="hero-image absolute inset-0" />

      <div className="relative z-10 flex min-h-[570px] flex-col justify-between p-7 text-white md:min-h-[680px] md:p-14">
        <div className="flex justify-between text-[9px] font-medium tracking-[0.2em]">
          <span>INDEPENDENT STYLE. CONSIDERED LIVING.</span>
          <span className="hidden md:block">EST. 2026 / NIGERIA</span>
        </div>

        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#d8e76a]">
            MORE THAN WHAT YOU WEAR.
          </p>

          <h1 className="font-editorial text-7xl leading-[0.85] tracking-[-0.055em] md:text-[112px]">
            Make room
            <br />
            for <span className="italic text-[#d8e76a]">expression.</span>
          </h1>

          <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <a href="#collection" className="lime-button">
              Explore the collection <span>↗</span>
            </a>

            <p className="max-w-[220px] text-xs leading-6 text-white/80">
              Thoughtfully selected pieces for people who see things
              differently.
            </p>
          </div>
        </div>

        <div className="flex justify-between text-[9px] tracking-[0.2em]">
          <span>01 — THE NOVA POINT OF VIEW</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}

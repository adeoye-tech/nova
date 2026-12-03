
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative mx-3 mt-3 min-h-[580px] overflow-hidden bg-[#20251f] md:mx-6 md:min-h-[700px]"
    >
      {/* Fashion campaign background */}
      <div className="absolute inset-0">
        <img
          src="/images/nova-hero.jpg"
          alt=""
          className="h-full w-full object-cover object-[center_35%] md:object-[center_30%]"
        />
      </div>

      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#20251f]/65 via-[#20251f]/25 to-transparent" />

      <div className="relative z-10 flex min-h-[580px] flex-col justify-between p-7 text-[#f2efe7] md:min-h-[700px] md:p-14">
        <div className="flex justify-between text-[9px] font-medium tracking-[0.2em]">
          <span>INDEPENDENT STYLE. CONSIDERED LIVING.</span>
          <span className="hidden md:block">EST. 2026 / NIGERIA</span>
        </div>

        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#d8e76a]">
            MORE THAN WHAT YOU WEAR.
          </p>

          <h1 className="font-editorial text-7xl leading-[0.85] tracking-[-0.055em] md:text-[112px]">
            Make room
            <br />
            for <span className="italic text-[#d8e76a]">expression.</span>
          </h1>

          <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Link href="/shop" className="lime-button">
              Explore the collection <span>↗</span>
            </Link>

            <p className="max-w-[220px] text-xs leading-6 text-[#f2efe7]/90">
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

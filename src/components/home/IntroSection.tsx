
export default function IntroSection() {
  return (
    <section className="grid gap-8 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
      <div>
        <p className="text-[10px] font-bold tracking-[0.2em] text-[#b94b37]">
          A DIFFERENT KIND OF EVERYDAY
        </p>

        <h2 className="font-editorial mt-5 max-w-xl text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">
          Not made to fit in.{" "}
          <span className="italic text-[#b94b37]">
            Made to mean more.
          </span>
        </h2>
      </div>

      <div className="flex flex-col justify-end md:items-end">
        <p className="max-w-sm text-sm leading-7 text-[#77786e]">
          We believe the things you choose should say something about you.
          Discover a considered collection of fashion, accessories and
          lifestyle essentials.
        </p>

        <a
          href="#story"
          className="mt-6 border-b border-[#20251f] pb-2 text-[10px] font-bold tracking-[0.15em]"
        >
          DISCOVER OUR WORLD
        </a>
      </div>
    </section>
  );
}

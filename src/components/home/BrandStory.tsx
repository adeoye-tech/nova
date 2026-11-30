
export default function BrandStory() {
  return (
    <section
      id="story"
      className="grid gap-10 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32"
    >
      <div className="flex flex-col justify-center">
        <p className="text-[10px] font-bold tracking-[0.2em] text-[#b94b37]">
          THE NOVA PHILOSOPHY
        </p>

        <h2 className="font-editorial mt-6 text-6xl leading-[0.9] tracking-[-0.04em] md:text-8xl">
          Own your
          <br />
          <span className="italic">perspective.</span>
        </h2>

        <p className="mt-8 max-w-sm text-sm leading-7 text-[#77786e]">
          NOVA is a celebration of personal expression. A space for
          discovering pieces that feel like you, challenge the ordinary
          and make everyday living more intentional.
        </p>

        <a href="#collection" className="lime-button mt-8 w-fit">
          Find your next favourite ↗
        </a>
      </div>

      <div className="flex min-h-[380px] items-center justify-center bg-[#d8e76a] p-10">
        <div className="text-center">
          <p className="text-[10px] font-bold tracking-[0.3em]">
            THE WORLD IS YOURS TO SHAPE
          </p>

          <p className="font-editorial mt-6 text-8xl font-bold tracking-[-0.1em]">
            N<span className="text-[#b94b37]">.</span>
          </p>

          <p className="mt-5 text-[10px] tracking-[0.25em]">
            OBJECTS OF EXPRESSION
          </p>
        </div>
      </div>
    </section>
  );
}

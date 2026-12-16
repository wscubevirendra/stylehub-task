// Main banner: heading, description, call-to-action buttons and a fashion image.
function HeroSection() {
  return (
    <section id="top" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
      <div>
        <p className="mb-4 inline-block rounded-full bg-brand/10 px-4 py-1 text-sm font-medium text-brand">
          Winter Edit 2026
        </p>
        <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
          Dress for the season you actually live in.
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink/70">
          Layers, tailoring and everyday basics, made to be worn on repeat
          and priced to be bought without guilt.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#trending" className="rounded-full bg-brand px-8 py-3 font-medium text-white transition hover:bg-ink">
            Shop the edit
          </a>
          <a href="#categories" className="rounded-full border border-ink px-8 py-3 font-medium transition hover:bg-ink hover:text-white">
            Browse categories
          </a>
        </div>
      </div>

      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
          alt="Model wearing the winter collection"
          className="h-[480px] w-full rounded-[2rem] object-cover sm:h-[560px]"
        />
        <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg sm:left-[-1.5rem]">
          <p className="text-sm text-ink/60">New this week</p>
          <p className="font-display text-xl font-bold">120+ fresh styles</p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

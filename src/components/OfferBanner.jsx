// Promotional banner with a big discount message and a coupon code.
function OfferBanner() {
  return (
    <section id="offer" className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-brand p-8 text-white sm:p-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            Winter Sale: up to 40% off outerwear
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Coats, puffers and knits from the season you are wearing right now.
            Offer ends Sunday midnight.
          </p>
          <a href="#trending" className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-brand transition hover:bg-ink hover:text-white">
            Shop the sale
          </a>
        </div>

        <div className="rounded-3xl border-2 border-dashed border-white/50 p-8 text-center">
          <p className="text-sm text-white/80">Extra 10% off with code</p>
          <p className="mt-2 font-display text-4xl font-bold">WINTER10</p>
          <p className="mt-2 text-sm text-white/80">Valid on orders above ₹2,999</p>
        </div>
      </div>
    </section>
  );
}

export default OfferBanner;

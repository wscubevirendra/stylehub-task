// Static newsletter form. It has no functionality yet.
function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-14">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Get first access to new drops
        </h2>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          One email a week with new arrivals and private sale links. Unsubscribe anytime.
        </p>
        <div className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 rounded-full bg-white px-6 py-3 text-ink outline-none"
          />
          <button className="rounded-full bg-brand px-8 py-3 font-medium text-white transition hover:bg-white hover:text-ink">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;

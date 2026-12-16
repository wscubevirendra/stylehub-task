// Logo, navigation links, search input and cart button.
function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-mist bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight">
          STYLEHUB
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          <li><a href="#categories" className="hover:text-brand">Categories</a></li>
          <li><a href="#trending" className="hover:text-brand">Trending</a></li>
          <li><a href="#offer" className="hover:text-brand">Offers</a></li>
          <li><a href="#features" className="hover:text-brand">Why us</a></li>
        </ul>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search jackets, shirts..."
            className="hidden w-48 rounded-full border border-mist bg-paper px-4 py-2 text-sm outline-none focus:border-brand lg:block"
          />
          <button className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white hover:bg-brand">
            Cart (0)
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

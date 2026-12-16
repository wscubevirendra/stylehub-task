// Three-column footer: brand, shop links and help links.
function Footer() {
  return (
    <footer className="border-t border-mist bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl font-bold">STYLEHUB</h3>
          <p className="mt-3 max-w-xs text-ink/70">
            Everyday fashion with a sharp fit, made for people who like getting dressed.
          </p>
        </div>

        <div>
          <h4 className="font-bold">Shop</h4>
          <ul className="mt-4 space-y-2 text-ink/70">
            <li><a href="#categories" className="hover:text-brand">Men</a></li>
            <li><a href="#categories" className="hover:text-brand">Women</a></li>
            <li><a href="#categories" className="hover:text-brand">Accessories</a></li>
            <li><a href="#offer" className="hover:text-brand">Sale</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold">Help</h4>
          <ul className="mt-4 space-y-2 text-ink/70">
            <li>Track your order</li>
            <li>Returns and exchanges</li>
            <li>Size guide</li>
            <li>support@stylehub.example</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-mist py-5 text-center text-sm text-ink/60">
        © 2026 STYLEHUB. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;

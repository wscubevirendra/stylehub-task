// A product tile that uses &&, and ternary operators for conditional rendering.
function ProductCard({
  title,
  image,
  category,
  price,
  discountPrice,
  isBestSeller,
  isAvailable,
}) {
  return (
    <div className="group flex flex-col rounded-3xl bg-white p-3 transition hover:shadow-xl">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={title}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Best Seller badge only shows when isBestSeller is true */}
        {isBestSeller && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
            Best Seller
          </span>
        )}

        {/* SALE or REGULAR label */}
        <span
          className={
            "absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold " +
            (discountPrice > 0 ? "bg-sale text-white" : "bg-mist text-ink")
          }
        >
          {discountPrice > 0 ? "SALE" : "REGULAR"}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="text-sm text-ink/60">{category}</p>
        <h3 className="mt-1 text-lg font-bold">{title}</h3>

        {/* Discounted price or normal price */}
        <div className="mt-2 flex items-baseline gap-2">
          {discountPrice > 0 ? (
            <>
              <span className="text-xl font-bold text-sale">₹{discountPrice}</span>
              <span className="text-sm text-ink/50 line-through">₹{price}</span>
            </>
          ) : (
            <span className="text-xl font-bold">₹{price}</span>
          )}
        </div>

        {/* Add To Cart or Out Of Stock. Button is disabled when unavailable */}
        <button
          disabled={!isAvailable}
          className={
            "mt-4 rounded-full py-3 text-sm font-medium transition " +
            (isAvailable
              ? "bg-ink text-white hover:bg-brand"
              : "cursor-not-allowed bg-mist text-ink/40")
          }
        >
          {isAvailable ? "Add To Cart" : "Out Of Stock"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

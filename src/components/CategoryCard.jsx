// A category tile. isNew decides if the badge says NEW or POPULAR.
function CategoryCard({ title, image, count, isNew }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white">
      <img
        src={image}
        alt={title}
        className="h-96 w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        className={
          "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white " +
          (isNew ? "bg-brand" : "bg-ink")
        }
      >
        {isNew ? "NEW" : "POPULAR"}
      </span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
        <h3 className="font-display text-2xl font-bold">{title}</h3>
        <p className="text-sm text-white/80">{count} items</p>
      </div>
    </div>
  );
}

export default CategoryCard;

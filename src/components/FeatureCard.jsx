// A small card explaining one store benefit. Receives icon, title and description.
function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-3xl bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-2xl">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-ink/70">{description}</p>
    </div>
  );
}

export default FeatureCard;

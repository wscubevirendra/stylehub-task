// Reusable heading for every section. Receives title and subtitle as props.
function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-10 max-w-xl">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      <p className="mt-3 text-ink/70">{subtitle}</p>
    </div>
  );
}

export default SectionHeading;

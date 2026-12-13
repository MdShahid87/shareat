/* Implements a reusable UI component with consistent Shareat styling and accessible interaction.*/
export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="border-b border-green-100 bg-[#f4faf5] px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-green-800">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-gray-600">{description}</p>
      </div>
    </section>
  );
}

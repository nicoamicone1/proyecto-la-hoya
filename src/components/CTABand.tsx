import Link from "next/link";

export default function CTABand({
  title = "Este espacio también es tuyo.",
  text = "Cada aporte, del tamaño que sea, construye el parque que Yerba Buena se merece.",
  primaryHref = "/donar",
  primaryLabel = "Donar ahora",
  secondaryHref = "/participa",
  secondaryLabel = "Ver formas de participar",
}: {
  title?: string;
  text?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-pine-900">
      <svg
        className="pointer-events-none absolute -right-10 -top-16 h-72 w-72 text-pine-800"
        viewBox="0 0 200 200"
        fill="currentColor"
        aria-hidden
      >
        <circle cx="100" cy="100" r="100" />
      </svg>
      <svg
        className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 text-pine-800/60"
        viewBox="0 0 200 200"
        fill="currentColor"
        aria-hidden
      >
        <circle cx="100" cy="100" r="100" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-sand-50 sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pine-100">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={primaryHref}
            className="w-full rounded-full bg-clay-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-clay-400 sm:w-auto"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="w-full rounded-full border border-pine-400 px-8 py-3.5 text-base font-semibold text-sand-50 transition-colors hover:bg-pine-800 sm:w-auto"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

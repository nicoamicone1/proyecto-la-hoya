import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl font-semibold text-pine-200">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-pine-950">
        Esta página no existe — pero el parque sí.
      </h1>
      <p className="mt-3 max-w-md text-pine-800">
        Si llegaste acá buscando tu página “Mi aporte”, revisá el link que te
        enviamos por mail: el código de referencia debe estar completo.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-pine-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
        >
          Volver al inicio
        </Link>
        <Link
          href="/contacto"
          className="rounded-full border border-pine-300 px-7 py-3 text-sm font-semibold text-pine-800 transition-colors hover:bg-pine-50"
        >
          Contactar al equipo
        </Link>
      </div>
    </section>
  );
}

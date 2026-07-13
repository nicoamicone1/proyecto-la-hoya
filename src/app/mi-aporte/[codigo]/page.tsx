import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ProgressBar from "@/components/ProgressBar";
import {
  aportesEjemplo,
  areas,
  catalogo,
  formatPesos,
  hitos,
} from "@/data/mock";

export const metadata: Metadata = {
  title: "Mi aporte",
  description: "Seguimiento personal de tu aporte al Ecoparque La Hoya.",
};

export default async function MiAportePage({
  params,
}: {
  params: Promise<{ codigo: string }>;
}) {
  const { codigo } = await params;
  const aporte = aportesEjemplo.find(
    (a) => a.codigoReferencia.toLowerCase() === codigo.toLowerCase()
  );
  if (!aporte) notFound();

  const item = catalogo.find((i) => i.id === aporte.itemId);
  const area = areas.find((a) => a.id === aporte.areaId);
  const proximos = hitos.filter((h) => !h.cumplido).slice(0, 2);

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <Reveal>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
            Mi aporte
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-pine-950 sm:text-4xl">
            Hola, {aporte.nombre.split(" ")[0]} 👋
          </h1>
          <p className="mt-3 text-pine-800">
            Este es el seguimiento personal de tu aporte. Esta página es tuya:
            se accede solo desde el link que te enviamos por mail.
          </p>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-10 overflow-hidden rounded-3xl border border-pine-100 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 bg-pine-900 px-7 py-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-pine-300">
                Código de referencia
              </p>
              <p className="font-mono text-lg font-bold text-sand-50">
                {aporte.codigoReferencia}
              </p>
            </div>
            <span className="rounded-full bg-pine-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
              ✓ Confirmado
            </span>
          </div>
          <dl className="grid gap-x-6 gap-y-4 px-7 py-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                Aporte
              </dt>
              <dd className="mt-1 font-semibold text-pine-950">
                {item?.emoji} {item?.nombre}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                Monto
              </dt>
              <dd className="mt-1 font-semibold text-pine-950">
                {formatPesos(aporte.monto)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                Fecha de confirmación
              </dt>
              <dd className="mt-1 font-semibold text-pine-950">{aporte.fecha}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pine-500">
                Área del parque
              </dt>
              <dd className="mt-1 font-semibold text-pine-950">{area?.nombre}</dd>
            </div>
          </dl>
        </div>
      </Reveal>

      {area && (
        <Reveal delay={200}>
          <div className="mt-6 rounded-3xl bg-sand-100 p-7">
            <p className="font-display text-lg font-semibold text-pine-950">
              Tu aporte forma parte del {area.avancePct}% de avance en{" "}
              {area.nombre}.
            </p>
            <div className="mt-4">
              <ProgressBar pct={area.avancePct} label={area.nombre} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-pine-700">
              Los aportes simbólicos no tienen contador individual: suman al
              avance de su área funcional del parque.
            </p>
          </div>
        </Reveal>
      )}

      <Reveal delay={260}>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-pine-100 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-pine-950">
              Certificado digital
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pine-800">
              Tu certificado de aporte al Ecoparque La Hoya, listo para
              descargar y compartir.
            </p>
            <button
              type="button"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-pine-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Descargar certificado
            </button>
          </div>
          <div className="rounded-3xl border border-pine-100 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-pine-950">
              Próximos hitos
            </h2>
            <ul className="mt-3 space-y-3">
              {proximos.map((h) => (
                <li key={h.id} className="flex gap-3 text-sm">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-clay-500" aria-hidden />
                  <div>
                    <p className="font-semibold text-pine-950">{h.titulo}</p>
                    <p className="text-xs text-pine-600">{h.fecha}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal delay={320}>
        <div className="mt-10 rounded-3xl bg-pine-900 p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-sand-50">
            El parque sigue creciendo. ¿Volvés a ser parte?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-pine-100">
            Cada nueva etapa abre nuevas convocatorias. Tu próximo aporte
            construye el siguiente hito.
          </p>
          <Link
            href="/donar"
            className="mt-6 inline-flex rounded-full bg-clay-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-clay-400"
          >
            Hacer un nuevo aporte
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

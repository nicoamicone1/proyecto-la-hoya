import Link from "next/link";
import ProgressBar from "./ProgressBar";
import type { Convocatoria } from "@/data/types";
import { formatPesos } from "@/data/mock";

const tonos = {
  pine: "from-pine-600 to-pine-800",
  clay: "from-clay-500 to-clay-700",
  sky: "from-pine-400 to-pine-600",
};

export default function ConvocatoriaCard({ c }: { c: Convocatoria }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-pine-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`relative flex h-36 items-end bg-gradient-to-br ${tonos[c.tono]} p-5`}
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-15"
          aria-hidden
          preserveAspectRatio="none"
          viewBox="0 0 400 150"
        >
          <path
            d="M0 120 Q 60 70 120 100 T 240 90 T 400 110 L 400 150 L 0 150 Z"
            fill="white"
          />
          <path
            d="M0 140 Q 80 100 160 125 T 320 115 T 400 130 L 400 150 L 0 150 Z"
            fill="white"
            opacity="0.6"
          />
        </svg>
        <div className="relative flex w-full items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white">
            {c.espacio}
          </h3>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
              c.estado === "alcanzada"
                ? "bg-white text-pine-800"
                : "bg-white/20 text-white ring-1 ring-white/50"
            }`}
          >
            {c.estado === "alcanzada" ? "✓ Meta alcanzada" : "Abierta"}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm leading-relaxed text-pine-800">{c.descripcion}</p>
        <div className="mt-auto space-y-3">
          <ProgressBar
            pct={c.financiadoPct}
            tone={c.tono}
            label={`Objetivo ${formatPesos(c.objetivoPesos)}`}
          />
          {c.estado === "abierta" ? (
            <Link
              href={`/donar?convocatoria=${c.id}`}
              className="inline-flex w-full items-center justify-center rounded-full bg-pine-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
            >
              Apadrinar este espacio
            </Link>
          ) : (
            <p className="rounded-2xl bg-pine-50 px-4 py-2.5 text-center text-xs leading-relaxed text-pine-700">
              El excedente se destina a la etapa siguiente de este espacio o al
              desarrollo general del parque.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

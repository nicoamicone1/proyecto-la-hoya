import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Accordion from "@/components/Accordion";
import CTABand from "@/components/CTABand";
import { faq, hitos, reportes } from "@/data/mock";

export const metadata: Metadata = {
  title: "Avances",
  description:
    "Cómo funciona el fondo, línea de tiempo de obra con hitos reales, reportes descargables y preguntas frecuentes.",
};

const rolesFondo = [
  {
    actor: "Municipalidad de Yerba Buena",
    rol: "Titular del predio. Garantiza el carácter público del parque y habilita cada etapa de obra.",
  },
  {
    actor: "Meta Tucumán",
    rol: "Coordina la articulación público-privada y la estrategia de convocatorias.",
  },
  {
    actor: "CB y Atrio",
    rol: "Administran el fondo, ejecutan la obra y elaboran las rendiciones periódicas.",
  },
];

const tipoLabel = {
  rendicion: "Rendición",
  informe: "Informe",
  acta: "Acta",
} as const;

export default function AvancesPage() {
  return (
    <>
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              kicker="Avances"
              title="¿Esto es real y está bien administrado?"
              intro="Sí — y esta página existe para demostrarlo. Desde la plata (el fondo) y desde la obra (los hitos), todo se rinde acá."
            />
          </Reveal>
        </div>
      </section>

      {/* CÓMO FUNCIONA EL FONDO */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="El fondo"
            title="Una cuenta única y dedicada"
            intro="Todos los aportes — ciudadanos, empresas y convenios — ingresan a la misma cuenta exclusiva del proyecto. Nada se mezcla con otras partidas."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {rolesFondo.map((r, i) => (
            <Reveal key={r.actor} delay={i * 100}>
              <div className="h-full rounded-3xl border border-pine-100 bg-white p-7 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine-100 font-display font-bold text-pine-800">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-pine-950">
                  {r.actor}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-800">
                  {r.rol}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-pine-900 p-7 sm:flex-row sm:items-center sm:p-8">
            <span className="text-3xl" aria-hidden>♻️</span>
            <p className="text-sm leading-relaxed text-pine-100">
              <strong className="text-sand-50">Regla de excedentes:</strong>{" "}
              si una convocatoria supera su objetivo, el excedente se destina
              al desarrollo general del parque o a la etapa siguiente del mismo
              espacio. Esta regla es pública e inmodificable.
            </p>
          </div>
        </Reveal>
      </section>

      {/* LÍNEA DE TIEMPO */}
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionHeading
              kicker="La obra"
              title="Línea de tiempo del proyecto"
              intro="Hitos cumplidos y próximos, etapa por etapa. Con fotos reales de obra a medida que avanza."
            />
          </Reveal>
          <ol className="relative mt-12 space-y-8 border-l-2 border-pine-200 pl-8 sm:pl-10">
            {hitos.map((h, i) => (
              <Reveal key={h.id} delay={i * 80}>
                <li className="relative">
                  <span
                    className={`absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-sand-50 sm:-left-[49px] ${
                      h.cumplido ? "bg-pine-600 text-white" : "bg-white ring-pine-100"
                    }`}
                    aria-hidden
                  >
                    {h.cumplido ? (
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-pine-300" />
                    )}
                  </span>
                  <div className="rounded-3xl border border-pine-100 bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-pine-600">
                        {h.fecha}
                      </span>
                      <span className="rounded-full bg-pine-50 px-2.5 py-0.5 text-xs font-semibold text-pine-700">
                        Etapa {h.etapa}
                      </span>
                      {h.cumplido && (
                        <span className="rounded-full bg-pine-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                          ✓ Cumplido
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-pine-950">
                      {h.titulo}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-pine-800">
                      {h.descripcion}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* DOCUMENTACIÓN */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <SectionHeading
                kicker="Documentación"
                title="Reportes y rendiciones"
                intro="Documentos descargables, publicados con cada cierre de período."
              />
              <ul className="mt-8 space-y-3">
                {reportes.map((r) => (
                  <li key={r.id}>
                    <a
                      href="#"
                      className="group flex items-center gap-4 rounded-2xl border border-pine-100 bg-white p-5 transition-shadow hover:shadow-md"
                      aria-label={`Descargar ${r.titulo} (PDF de ejemplo)`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay-50 text-clay-600" aria-hidden>
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                          <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                        </svg>
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-pine-950 group-hover:text-pine-700">
                          {r.titulo}
                        </p>
                        <p className="text-xs text-pine-600">
                          {tipoLabel[r.tipo]} · {r.fecha} · PDF
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div>
              <SectionHeading kicker="Dudas" title="Preguntas frecuentes" />
              <div className="mt-8">
                <Accordion items={faq} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Viste los avances. Ahora sé parte de los próximos."
        text="Cada hito nuevo se construye con los aportes que entran hoy."
      />
    </>
  );
}

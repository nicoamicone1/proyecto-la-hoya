import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProgressBar from "@/components/ProgressBar";
import ConvocatoriaCard from "@/components/ConvocatoriaCard";
import { areas, catalogo, convocatorias, formatPesos } from "@/data/mock";

export const metadata: Metadata = {
  title: "Participá",
  description:
    "Doná, apadriná un espacio, sumate como empresa aliada o anotate como voluntario. Participar es más que pagar.",
};

export default function ParticipaPage() {
  return (
    <>
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              kicker="Participá"
              title="Participar es más que pagar"
              intro="Un fondo único, tres niveles de aporte — y también tu tiempo. Elegí la forma que te quede cómoda: todas construyen el mismo parque."
            />
          </Reveal>
          <Reveal delay={150}>
            <nav
              className="mt-8 flex flex-wrap gap-3"
              aria-label="Secciones de participación"
            >
              {[
                { href: "#dona", label: "🌳 Doná" },
                { href: "#apadrina", label: "🏗️ Apadriná un espacio" },
                { href: "#empresas", label: "🤝 Empresas y aliados" },
                { href: "#voluntariado", label: "🙌 Voluntariado" },
              ].map((t) => (
                <a
                  key={t.href}
                  href={t.href}
                  className="rounded-full border border-pine-200 bg-white px-5 py-2.5 text-sm font-semibold text-pine-800 transition-colors hover:border-pine-400 hover:text-pine-950"
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </Reveal>
        </div>
      </section>

      {/* DONÁ — catálogo simbólico */}
      <section id="dona" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionHeading
              kicker="Nivel 1 · Ciudadanos"
              title="Catálogo simbólico"
              intro="Doná un árbol, un banco, un cesto o una mesa. No comprás el objeto: representás el impacto de tu aporte, que suma al avance de su área del parque."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catalogo.map((item, i) => {
              const area = areas.find((a) => a.id === item.areaId);
              return (
                <Reveal key={item.id} delay={(i % 3) * 100}>
                  <article className="flex h-full flex-col rounded-3xl border border-pine-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="text-4xl" aria-hidden>{item.emoji}</span>
                      <span className="rounded-full bg-pine-50 px-3 py-1 text-xs font-semibold text-pine-700">
                        {area?.nombre}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-pine-950">
                      {item.nombre}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-pine-800">
                      {item.equivalencia}
                    </p>
                    <p className="mt-4 text-sm text-pine-700">
                      Desde{" "}
                      <strong className="text-base text-pine-950">
                        {formatPesos(item.montos[0])}
                      </strong>
                    </p>
                    <Link
                      href={`/donar?item=${item.id}`}
                      className="mt-4 inline-flex items-center justify-center rounded-full bg-clay-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-clay-600"
                    >
                      Donar {item.nombre.toLowerCase()}
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={150}>
            <div className="mt-12 rounded-3xl bg-sand-100 p-6 sm:p-8">
              <p className="font-display text-lg font-semibold text-pine-950">
                Tu aporte no tiene contador propio — y eso es a propósito.
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-pine-800">
                Cada donación simbólica suma al avance de su área funcional.
                Después de donar vas a poder decir:{" "}
                <em>
                  “Mi aporte forma parte del {areas[0].avancePct}% de avance en
                  Arbolado y Paisajismo.”
                </em>
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {areas.map((a) => (
                  <ProgressBar key={a.id} pct={a.avancePct} label={a.nombre} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* APADRINÁ */}
      <section id="apadrina" className="scroll-mt-20 bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionHeading
              kicker="Nivel 2 · Empresas"
              title="Apadriná un espacio"
              intro="Convocatorias con presupuesto objetivo, estado y avance porcentual visibles. Montos con trazabilidad real, espacio por espacio."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {convocatorias.map((c, i) => (
              <Reveal key={c.id} delay={(i % 2) * 100}>
                <ConvocatoriaCard c={c} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <p className="mt-8 rounded-2xl border border-pine-200 bg-white px-5 py-4 text-sm leading-relaxed text-pine-800">
              <strong>Regla de excedentes:</strong> si una convocatoria supera
              su objetivo, el excedente se destina al desarrollo general del
              parque o a la etapa siguiente del mismo espacio.
            </p>
          </Reveal>
        </div>
      </section>

      {/* EMPRESAS Y GRANDES APORTES */}
      <section id="empresas" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeading
                  kicker="Nivel 3 · Grandes aportes"
                  title="Convenios estratégicos"
                  intro="Infraestructura, equipamiento y co-branding institucional para empresas e instituciones que quieren un rol protagónico en el parque."
                />
                <ul className="mt-8 space-y-4">
                  {[
                    {
                      t: "Patrocinio institucional",
                      d: "Acompañamiento integral de una etapa u obra, con presencia en toda la comunicación del proyecto.",
                    },
                    {
                      t: "Naming de espacios",
                      d: "Mención institucional del espacio apadrinado, siempre con criterio público: reconocimiento, no publicidad.",
                    },
                    {
                      t: "Convenios y aportes en especie",
                      d: "Materiales, maquinaria, servicios profesionales u horas de trabajo, valorizados dentro del fondo.",
                    },
                  ].map((x) => (
                    <li key={x.t} className="flex gap-4 rounded-2xl border border-pine-100 bg-white p-5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pine-600 text-white" aria-hidden>
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-semibold text-pine-950">{x.t}</p>
                        <p className="mt-1 text-sm leading-relaxed text-pine-800">{x.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="rounded-3xl bg-pine-900 p-8 sm:p-10">
                <h3 className="font-display text-2xl font-semibold text-sand-50">
                  Reconocimiento proporcional y responsable
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pine-100">
                  El espacio sigue siendo público: el reconocimiento nunca lo
                  convierte en publicidad privada.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-pine-100">
                  {[
                    "Mención institucional del espacio",
                    "Presencia en la sección Aliados",
                    "Placa discreta en el parque",
                    "Comunicación en prensa",
                  ].map((x) => (
                    <li key={x} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-clay-400" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contacto"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-clay-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-clay-400"
                >
                  Iniciar una conversación
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VOLUNTARIADO */}
      <section id="voluntariado" className="scroll-mt-20 bg-sand-100">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHeading
                  kicker="Voluntariado"
                  title="Poné el cuerpo, no solo el aporte"
                  intro="Mesas de trabajo, jornadas comunitarias de plantación y limpieza, y actividades educativas en el parque."
                />
                <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-clay-50 px-4 py-2 text-sm font-semibold text-clay-700 ring-1 ring-clay-200">
                  <span className="h-2 w-2 rounded-full bg-clay-500" aria-hidden />
                  Disponible en la próxima etapa
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="rounded-3xl border border-pine-100 bg-white p-8">
                <h3 className="font-display text-xl font-semibold text-pine-950">
                  Dejanos tu interés
                </h3>
                <p className="mt-2 text-sm text-pine-800">
                  Te escribimos cuando abran las primeras jornadas.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contacto?motivo=voluntariado"
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-pine-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
                  >
                    Quiero ser voluntario
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

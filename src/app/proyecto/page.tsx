import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import BeforeAfter from "@/components/BeforeAfter";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "El Proyecto",
  description:
    "Masterplan, premisas y componentes del Ecoparque La Hoya: un espacio público diseñado con criterio ambiental, cultural y de viabilidad.",
};

const premisas = [
  {
    titulo: "Preservación ambiental",
    texto:
      "El diseño parte de la flora y la topografía existentes: se interviene lo mínimo y se restaura lo degradado.",
    icono: "🌱",
  },
  {
    titulo: "Adaptación al terreno",
    texto:
      "La hoya natural del predio ordena el masterplan: caminerías en curva de nivel y el anfiteatro sobre la pendiente.",
    icono: "⛰️",
  },
  {
    titulo: "Cultura y comunidad",
    texto:
      "Espacios pensados para encuentros, festivales, ferias y actividades educativas abiertas a todos.",
    icono: "🎭",
  },
  {
    titulo: "Etapabilidad y viabilidad",
    texto:
      "El parque se construye por etapas financiables: cada tramo queda operativo y útil apenas se termina.",
    icono: "🧩",
  },
];

const componentes = [
  {
    titulo: "Caminerías y pista de salud",
    texto:
      "Circuito accesible de senderos y una pista aeróbica de 2,4 km con estaciones de ejercicio e iluminación de bajo consumo.",
    etapa: "Etapa 1",
  },
  {
    titulo: "Anfiteatro natural",
    texto:
      "Gradas adaptadas a la pendiente para espectáculos, cine al aire libre y actos comunitarios, sin grandes movimientos de suelo.",
    etapa: "Etapa 2",
  },
  {
    titulo: "Áreas deportivas",
    texto:
      "Canchas multiuso y estaciones de calistenia, abiertas a escuelas, clubes y vecinos durante todo el año.",
    etapa: "Etapa 2",
  },
  {
    titulo: "Playground",
    texto:
      "Juegos integradores e inclusivos con superficie amortiguante y sombra natural, en el corazón del parque.",
    etapa: "Etapa 2",
  },
];

const etapas = [
  {
    n: 1,
    titulo: "Base y accesos",
    texto: "Limpieza, caminerías, pista de salud, arbolado inicial y señalética.",
    estado: "En marcha",
  },
  {
    n: 2,
    titulo: "Espacios apadrinados",
    texto: "Playground, anfiteatro y áreas deportivas, según orden de financiamiento.",
    estado: "Convocatorias abiertas",
  },
  {
    n: 3,
    titulo: "Consolidación",
    texto: "Equipamiento complementario, sombra construida y programación cultural estable.",
    estado: "Próximamente",
  },
];

export default function ProyectoPage() {
  return (
    <>
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              kicker="El Proyecto"
              title="La Hoya, hoy y mañana"
              intro="Un predio de pedemonte que se transforma en ecoparque con criterio técnico, ambiental y ciudadano. Esto es lo que hay — y lo que vamos a construir entre todos."
            />
          </Reveal>
          <Reveal delay={150} className="mt-10">
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="Premisas"
            title="Cuatro criterios que ordenan cada decisión"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {premisas.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 100}>
              <div className="flex h-full gap-5 rounded-3xl border border-pine-100 bg-white p-7 shadow-sm">
                <span className="text-3xl" aria-hidden>{p.icono}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-pine-950">
                    {p.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine-800">
                    {p.texto}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-pine-900">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-clay-300">
              Componentes
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold text-sand-50 sm:text-4xl">
              Los espacios del parque
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {componentes.map((c, i) => (
              <Reveal key={c.titulo} delay={i * 100}>
                <div className="h-full rounded-3xl bg-pine-800/70 p-7 ring-1 ring-pine-700">
                  <span className="rounded-full bg-pine-950/60 px-3 py-1 text-xs font-semibold text-pine-200">
                    {c.etapa}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-sand-50">
                    {c.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pine-100">
                    {c.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="Etapabilidad"
            title="Un parque que crece por etapas"
            intro="Cada etapa queda operativa apenas se termina: el parque nunca es una promesa a diez años, es un espacio usable desde el primer tramo."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {etapas.map((e, i) => (
            <Reveal key={e.n} delay={i * 120}>
              <div className="relative h-full rounded-3xl border border-pine-100 bg-white p-7 shadow-sm">
                <span className="font-display text-5xl font-semibold text-pine-100">
                  {e.n}
                </span>
                <span className="absolute right-6 top-7 rounded-full bg-clay-50 px-3 py-1 text-xs font-semibold text-clay-700">
                  {e.estado}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-pine-950">
                  {e.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-800">
                  {e.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand
        title="El proyecto ya está en marcha."
        text="Sumate en la etapa que empieza ahora: cada aporte acelera el próximo tramo del parque."
      />
    </>
  );
}

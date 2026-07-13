import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProgressBar from "@/components/ProgressBar";
import ConvocatoriaCard from "@/components/ConvocatoriaCard";
import CTABand from "@/components/CTABand";
import ParkScene from "@/components/ParkScene";
import { aliados, areas, convocatorias, hitos } from "@/data/mock";

const ejes = [
  {
    titulo: "Un ecoparque para el cerro",
    texto:
      "Hectáreas de espacio público en el pedemonte de Yerba Buena, diseñadas respetando el terreno y su flora nativa.",
    icono: "🌿",
  },
  {
    titulo: "Construido entre todos",
    texto:
      "Ciudadanos, empresas e instituciones aportan a un fondo único y dedicado. No es una obra que se anuncia: es una obra que se comparte.",
    icono: "🤝",
  },
  {
    titulo: "Transparente por diseño",
    texto:
      "Cuenta exclusiva, rendiciones públicas y avances con fotos reales. Cada peso se puede seguir desde esta plataforma.",
    icono: "🔍",
  },
];

const formas = [
  {
    titulo: "Ciudadanos",
    bajada: "Catálogo simbólico",
    texto:
      "Doná un árbol, un banco, una mesa. Tu aporte suma al avance de un área real del parque.",
    href: "/participa#dona",
    cta: "Doná desde $15.000",
  },
  {
    titulo: "Empresas",
    bajada: "Apadrinamiento de espacios",
    texto:
      "Playground, anfiteatro, canchas. Objetivo claro, avance visible y reconocimiento institucional.",
    href: "/participa#apadrina",
    cta: "Apadriná un espacio",
  },
  {
    titulo: "Grandes aportes",
    bajada: "Convenios estratégicos",
    texto:
      "Infraestructura, equipamiento y co-branding institucional, gestionados por contacto directo.",
    href: "/participa#empresas",
    cta: "Conversemos",
  },
];

export default function Home() {
  const activas = convocatorias.filter((c) => c.estado === "abierta").slice(0, 3);
  const ultimos = hitos.filter((h) => h.cumplido).slice(-3).reverse();
  const instituciones = aliados.filter((a) => a.tipo === "institucion");

  return (
    <>
      {/* HERO — interpelar en menos de 30 segundos */}
      <section className="relative overflow-hidden">
        <ParkScene variant="manana" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-pine-950/60 via-pine-950/30 to-pine-950/70" />
        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-start justify-center px-4 py-24 sm:px-6">
          <Reveal>
            <p className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-sand-50 ring-1 ring-white/30 backdrop-blur">
              Ecoparque La Hoya · Yerba Buena, Tucumán
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Este espacio también es tuyo.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-sand-100 sm:text-xl">
              La Hoya es un nuevo modelo de espacio público: un ecoparque que no
              se construye para los vecinos, sino <strong>con</strong> los
              vecinos, las empresas y las instituciones de Tucumán.
            </p>
          </Reveal>
          <Reveal delay={360} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/donar"
              className="rounded-full bg-clay-500 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg transition-colors hover:bg-clay-400"
            >
              Donar ahora
            </Link>
            <Link
              href="/proyecto"
              className="rounded-full bg-white/15 px-8 py-3.5 text-center text-base font-semibold text-white ring-1 ring-white/40 backdrop-blur transition-colors hover:bg-white/25"
            >
              Conocé el proyecto
            </Link>
          </Reveal>
        </div>
      </section>

      {/* QUÉ ES LA HOYA EN 3 EJES */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="Qué es La Hoya"
            title="Un parque público con un modelo nuevo"
            intro="No es un sitio que informa sobre una obra decidida: es la interfaz de un sistema de participación ciudadana."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ejes.map((e, i) => (
            <Reveal key={e.titulo} delay={i * 120}>
              <div className="h-full rounded-3xl border border-pine-100 bg-white p-7 shadow-sm">
                <span className="text-3xl" aria-hidden>{e.icono}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-pine-950">
                  {e.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pine-800">
                  {e.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TRES FORMAS DE SER PARTE */}
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <SectionHeading
              kicker="Participá"
              title="Tres formas de ser parte"
              intro="Un fondo único, tres niveles de aporte. Todos entran a la misma cuenta dedicada; cada uno se comunica por su impacto."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {formas.map((f, i) => (
              <Reveal key={f.titulo} delay={i * 120}>
                <Link
                  href={f.href}
                  className="group flex h-full flex-col rounded-3xl border border-pine-100 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-clay-600">
                    {f.bajada}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-pine-950">
                    {f.titulo}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-pine-800">
                    {f.texto}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-pine-700 group-hover:text-pine-900">
                    {f.cta}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONVOCATORIAS ACTIVAS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="En marcha"
              title="Convocatorias activas"
              intro="Espacios con objetivo propio y avance visible. Así se ve un parque financiándose en tiempo real."
            />
            <Link
              href="/participa#apadrina"
              className="shrink-0 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
            >
              Ver todas →
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {activas.map((c, i) => (
            <Reveal key={c.id} delay={i * 120}>
              <ConvocatoriaCard c={c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONFIANZA */}
      <section className="bg-pine-900">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-clay-300">
                  Confiar es visible
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-sand-50 sm:text-4xl">
                  Un fondo único, con cuenta dedicada y rendición pública
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-pine-100">
                  Todos los aportes ingresan a una cuenta exclusiva del
                  proyecto. La administran en conjunto la Municipalidad de
                  Yerba Buena, Meta Tucumán, CB y Atrio — y cada movimiento se
                  rinde en esta plataforma.
                </p>
                <Link
                  href="/avances"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-pine-400 px-6 py-3 text-sm font-semibold text-sand-50 transition-colors hover:bg-pine-800"
                >
                  Cómo funciona el fondo
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {instituciones.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-2xl bg-pine-800/70 p-5 ring-1 ring-pine-700"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand-100 font-display text-sm font-bold text-pine-900">
                      {a.sigla}
                    </span>
                    <p className="mt-3 text-sm font-semibold text-sand-50">
                      {a.nombre}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-pine-200">
                      {a.rol}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ÚLTIMOS AVANCES */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              kicker="El proyecto se ve vivo"
              title="Últimos avances"
            />
            <Link
              href="/avances"
              className="shrink-0 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
            >
              Línea de tiempo completa →
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ultimos.map((h, i) => (
            <Reveal key={h.id} delay={i * 120}>
              <article className="h-full rounded-3xl border border-pine-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pine-600 text-white" aria-hidden>
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-pine-600">
                    Hito cumplido · {h.fecha}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-pine-950">
                  {h.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-800">
                  {h.descripcion}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10 rounded-3xl bg-sand-100 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
              Avance por área — aportes ciudadanos
            </p>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {areas.map((a) => (
                <ProgressBar key={a.id} pct={a.avancePct} label={a.nombre} />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}

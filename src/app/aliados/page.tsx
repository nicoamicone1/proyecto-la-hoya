import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import { aliados } from "@/data/mock";

export const metadata: Metadata = {
  title: "Aliados",
  description:
    "Instituciones, empresas y organizaciones que ya son parte de La Hoya. Cada aliado convoca a otros.",
};

const grupos = [
  {
    tipo: "institucion" as const,
    titulo: "Instituciones",
    intro: "El respaldo institucional que garantiza el carácter público del proyecto.",
  },
  {
    tipo: "empresa" as const,
    titulo: "Empresas",
    intro: "Padrinos y proveedores estratégicos de las convocatorias por espacio.",
  },
  {
    tipo: "organizacion" as const,
    titulo: "Organizaciones y comunidad",
    intro: "Las redes sociales y vecinales que le ponen el cuerpo al parque.",
  },
];

const historias = [
  {
    quien: "Vivero Tucumán Nativo",
    texto:
      "“Criamos especies del pedemonte hace veinte años. Que esos árboles vuelvan al cerro, plantados por los propios vecinos, es el proyecto que estábamos esperando.”",
    rol: "Empresa aliada — plan de arbolado",
  },
  {
    quien: "Vecinos por La Hoya",
    texto:
      "“Éramos un grupo de WhatsApp juntando firmas. Hoy somos parte de la mesa que decide cómo se cuida el parque. Eso es corresponsabilidad.”",
    rol: "Red vecinal",
  },
];

export default function AliadosPage() {
  return (
    <>
      <section className="bg-pine-50/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              kicker="Aliados"
              title="Cada aliado convoca a otros"
              intro="La Hoya se sostiene en una red: instituciones que garantizan, empresas que apadrinan y organizaciones que participan. Este es el mapa de quienes ya están."
            />
          </Reveal>
        </div>
      </section>

      {grupos.map((g, gi) => {
        const lista = aliados.filter((a) => a.tipo === g.tipo);
        return (
          <section
            key={g.tipo}
            className={gi % 2 === 1 ? "bg-pine-50/60" : undefined}
          >
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <Reveal>
                <SectionHeading kicker={g.titulo} title={g.titulo} intro={g.intro} />
              </Reveal>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {lista.map((a, i) => (
                  <Reveal key={a.id} delay={i * 80}>
                    <article className="h-full rounded-3xl border border-pine-100 bg-white p-6 shadow-sm">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-100 font-display text-base font-bold text-pine-800">
                        {a.sigla}
                      </span>
                      <h3 className="mt-4 font-semibold text-pine-950">
                        {a.nombre}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-pine-800">
                        {a.rol}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionHeading kicker="Historias" title="Historias destacadas" />
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {historias.map((h, i) => (
            <Reveal key={h.quien} delay={i * 120}>
              <blockquote className="h-full rounded-3xl bg-pine-900 p-8">
                <p className="font-display text-xl leading-relaxed text-sand-50">
                  {h.texto}
                </p>
                <footer className="mt-6">
                  <p className="font-semibold text-sand-50">{h.quien}</p>
                  <p className="text-sm text-pine-300">{h.rol}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-sand-100 p-8 text-center sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-pine-950">
              ¿Tu empresa u organización quiere sumarse?
            </h3>
            <Link
              href="/participa#empresas"
              className="rounded-full bg-clay-500 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-clay-600"
            >
              Sumate como aliado
            </Link>
          </div>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}

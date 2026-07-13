import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "./ContactForm";
import { aliados } from "@/data/mock";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escribinos: consultas, donaciones, alianzas empresariales, voluntariado y prensa.",
};

export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ motivo?: string }>;
}) {
  const { motivo } = await searchParams;
  const instituciones = aliados.filter((a) => a.tipo === "institucion");

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <div>
            <SectionHeading
              kicker="Contacto"
              title="Hablemos"
              intro="Pocas preguntas, cero fricción. Si tu consulta es sobre una alianza empresarial, también podés ir directo a la sección Participá."
            />
            <div className="mt-10 space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
                  Impulsan el proyecto
                </p>
                <ul className="mt-4 space-y-3">
                  {instituciones.map((a) => (
                    <li key={a.id} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine-100 font-display text-xs font-bold text-pine-800">
                        {a.sigla}
                      </span>
                      <span className="text-sm font-medium text-pine-900">
                        {a.nombre}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
                  Seguí el proyecto
                </p>
                <div className="mt-3 flex gap-3">
                  {["Instagram", "Facebook", "YouTube"].map((red) => (
                    <a
                      key={red}
                      href="#"
                      className="rounded-full border border-pine-200 px-4 py-2 text-sm font-medium text-pine-800 transition-colors hover:border-pine-400"
                    >
                      {red}
                    </a>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl bg-sand-100 p-6">
                <p className="font-semibold text-pine-950">
                  ¿Querés sumarte como aliado?
                </p>
                <p className="mt-1 text-sm text-pine-800">
                  Conocé las formas de patrocinio y convenio para empresas e
                  instituciones.
                </p>
                <Link
                  href="/participa#empresas"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
                >
                  Ir a Participá →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <ContactForm motivoInicial={motivo} />
        </Reveal>
      </div>
    </section>
  );
}

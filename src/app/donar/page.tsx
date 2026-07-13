import type { Metadata } from "next";
import DonarWizard from "./DonarWizard";

export const metadata: Metadata = {
  title: "Donar",
  description:
    "Doná al Ecoparque La Hoya: pocos pasos, montos claros y el 100% de tu aporte al fondo único del proyecto.",
};

export default async function DonarPage({
  searchParams,
}: {
  searchParams: Promise<{ item?: string; convocatoria?: string }>;
}) {
  const { item, convocatoria } = await searchParams;

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-clay-600">
          Donar es simple
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-pine-950 sm:text-4xl">
          Cuatro pasos, cero fricción
        </h1>
        <p className="mt-3 text-pine-800">
          Elegís tu aporte, dejás tus datos, transferís con tu código de
          referencia y el equipo te confirma por mail.
        </p>
      </div>
      <DonarWizard itemInicial={item} convocatoriaInicial={convocatoria} />
    </section>
  );
}

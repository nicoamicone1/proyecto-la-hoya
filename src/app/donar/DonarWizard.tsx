"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { areas, catalogo, convocatorias, formatPesos } from "@/data/mock";

type Modo = "catalogo" | "convocatoria";

const pasos = ["Tu aporte", "Tus datos", "Transferencia", "Confirmación"];

export default function DonarWizard({
  itemInicial,
  convocatoriaInicial,
}: {
  itemInicial?: string;
  convocatoriaInicial?: string;
}) {
  const [paso, setPaso] = useState(0);
  const [modo, setModo] = useState<Modo>(
    convocatoriaInicial ? "convocatoria" : "catalogo"
  );
  const [itemId, setItemId] = useState(itemInicial ?? catalogo[0].id);
  const [convId, setConvId] = useState(
    convocatoriaInicial ?? convocatorias.find((c) => c.estado === "abierta")!.id
  );
  const [monto, setMonto] = useState<number | null>(null);
  const [montoLibre, setMontoLibre] = useState("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [consiente, setConsiente] = useState(false);

  const codigo = useMemo(
    () => `LH-2026-${String(Math.floor(10000 + Math.random() * 89999))}`,
    []
  );

  const item = catalogo.find((i) => i.id === itemId)!;
  const conv = convocatorias.find((c) => c.id === convId)!;
  const area = areas.find((a) => a.id === item.areaId)!;

  const montoFinal =
    monto ?? (montoLibre ? Number(montoLibre.replace(/\D/g, "")) : 0);
  const pasoValido =
    paso === 0
      ? montoFinal > 0
      : paso === 1
        ? nombre.trim().length > 1 && /.+@.+\..+/.test(email)
        : true;

  return (
    <div className="mx-auto max-w-3xl">
      {/* indicador de pasos */}
      <ol className="flex items-center gap-2" aria-label="Progreso de la donación">
        {pasos.map((p, i) => (
          <li key={p} className="flex flex-1 flex-col items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                i < paso
                  ? "bg-pine-600 text-white"
                  : i === paso
                    ? "bg-clay-500 text-white"
                    : "bg-pine-100 text-pine-500"
              }`}
              aria-current={i === paso ? "step" : undefined}
            >
              {i < paso ? "✓" : i + 1}
            </span>
            <span
              className={`hidden text-xs font-medium sm:block ${
                i === paso ? "text-pine-950" : "text-pine-500"
              }`}
            >
              {p}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-3xl border border-pine-100 bg-white p-6 shadow-sm sm:p-9">
        {/* PASO 1 — ELEGÍ TU APORTE */}
        {paso === 0 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-pine-950">
              Elegí tu aporte
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-full bg-pine-50 p-1.5">
              {(
                [
                  ["catalogo", "Catálogo simbólico"],
                  ["convocatoria", "Apadrinar espacio"],
                ] as [Modo, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setModo(m);
                    setMonto(null);
                    setMontoLibre("");
                  }}
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    modo === m
                      ? "bg-pine-700 text-white shadow-sm"
                      : "text-pine-700 hover:text-pine-950"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {modo === "catalogo" ? (
              <>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {catalogo.map((i) => (
                    <button
                      key={i.id}
                      type="button"
                      onClick={() => setItemId(i.id)}
                      className={`rounded-2xl border-2 p-4 text-left transition-colors ${
                        itemId === i.id
                          ? "border-pine-600 bg-pine-50"
                          : "border-pine-100 hover:border-pine-300"
                      }`}
                      aria-pressed={itemId === i.id}
                    >
                      <span className="text-2xl" aria-hidden>{i.emoji}</span>
                      <p className="mt-1.5 text-sm font-semibold text-pine-950">
                        {i.nombre}
                      </p>
                    </button>
                  ))}
                </div>
                <p className="mt-4 rounded-2xl bg-sand-100 px-4 py-3 text-sm leading-relaxed text-pine-800">
                  {item.equivalencia} Suma al área{" "}
                  <strong>{area.nombre}</strong> ({area.avancePct}% de avance).
                </p>
                <p className="mt-6 text-sm font-semibold text-pine-900">Monto</p>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {item.montos.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setMonto(m);
                        setMontoLibre("");
                      }}
                      className={`rounded-2xl border-2 px-3 py-3 text-sm font-bold tabular-nums transition-colors ${
                        monto === m
                          ? "border-clay-500 bg-clay-50 text-clay-700"
                          : "border-pine-100 text-pine-900 hover:border-pine-300"
                      }`}
                      aria-pressed={monto === m}
                    >
                      {formatPesos(m)}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="mt-6 space-y-3">
                  {convocatorias
                    .filter((c) => c.estado === "abierta")
                    .map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setConvId(c.id)}
                        className={`flex w-full items-center justify-between gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${
                          convId === c.id
                            ? "border-pine-600 bg-pine-50"
                            : "border-pine-100 hover:border-pine-300"
                        }`}
                        aria-pressed={convId === c.id}
                      >
                        <div>
                          <p className="font-semibold text-pine-950">{c.espacio}</p>
                          <p className="text-xs text-pine-700">
                            Objetivo {formatPesos(c.objetivoPesos)} ·{" "}
                            {c.financiadoPct}% financiado
                          </p>
                        </div>
                        <span
                          className={`h-5 w-5 shrink-0 rounded-full border-2 ${
                            convId === c.id
                              ? "border-pine-600 bg-pine-600"
                              : "border-pine-300"
                          }`}
                          aria-hidden
                        />
                      </button>
                    ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-pine-700">
                  Los apadrinamientos suelen gestionarse con el equipo — para
                  grandes aportes te contactamos tras el formulario.
                </p>
              </>
            )}

            <div className="mt-5">
              <label htmlFor="montoLibre" className="text-sm font-semibold text-pine-900">
                {modo === "catalogo" ? "U otro monto" : "Monto del aporte"}
              </label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-pine-500">
                  $
                </span>
                <input
                  id="montoLibre"
                  type="text"
                  inputMode="numeric"
                  value={montoLibre}
                  onChange={(e) => {
                    setMontoLibre(e.target.value.replace(/[^\d.]/g, ""));
                    setMonto(null);
                  }}
                  placeholder="Ingresá un monto"
                  className="w-full rounded-2xl border border-pine-200 bg-sand-50 py-3 pl-9 pr-4 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 2 — TUS DATOS */}
        {paso === 1 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-pine-950">
              Tus datos
            </h2>
            <p className="mt-2 text-sm text-pine-800">
              Solo lo necesario para confirmarte el aporte y mandarte los avances.
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="don-nombre" className="block text-sm font-semibold text-pine-900">
                  Nombre y apellido
                </label>
                <input
                  id="don-nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="don-email" className="block text-sm font-semibold text-pine-900">
                  Email
                </label>
                <input
                  id="don-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
                  placeholder="tu@mail.com"
                />
                <p className="mt-1.5 text-xs text-pine-600">
                  Acá te llega la confirmación y el link a tu página “Mi aporte”.
                </p>
              </div>
              <label className="flex items-start gap-3 rounded-2xl bg-sand-100 p-4">
                <input
                  type="checkbox"
                  checked={consiente}
                  onChange={(e) => setConsiente(e.target.checked)}
                  className="mt-0.5 h-5 w-5 rounded accent-pine-700"
                />
                <span className="text-sm leading-relaxed text-pine-800">
                  Acepto aparecer en el <strong>listado anual de donantes</strong>{" "}
                  (opcional). Tu aporte es válido igual si no lo marcás.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* PASO 3 — TRANSFERENCIA */}
        {paso === 2 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-pine-950">
              Transferí a la cuenta del fondo
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-pine-800">
              Sin checkout ni comisiones: el 100% de tu aporte llega al fondo.
              Usá el código de referencia para que el equipo concilie tu
              transferencia.
            </p>
            <dl className="mt-6 space-y-3 rounded-2xl bg-pine-950 p-6 text-sm">
              {[
                ["Titular", "Fondo Ecoparque La Hoya"],
                ["Banco", "Banco de Tucumán (demo)"],
                ["CBU", "0000000-00000000000000 (demo)"],
                ["Alias", "LAHOYA.PARQUE.FONDO"],
                ["Monto", formatPesos(montoFinal)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4">
                  <dt className="text-pine-300">{k}</dt>
                  <dd className="font-semibold text-sand-50">{v}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 border-t border-pine-800 pt-3">
                <dt className="text-pine-300">Código de referencia</dt>
                <dd className="rounded-lg bg-clay-500 px-3 py-1 font-mono text-base font-bold text-white">
                  {codigo}
                </dd>
              </div>
            </dl>
            <p className="mt-4 rounded-2xl bg-sand-100 px-4 py-3 text-xs leading-relaxed text-pine-800">
              <strong>Importante:</strong> poné el código{" "}
              <span className="font-mono font-bold">{codigo}</span> en el
              concepto o referencia de la transferencia. Así confirmamos tu
              aporte en menos de 72 hs hábiles.
            </p>
          </div>
        )}

        {/* PASO 4 — CONFIRMACIÓN */}
        {paso === 3 && (
          <div className="text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pine-100 text-pine-700" aria-hidden>
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <h2 className="mt-5 font-display text-2xl font-semibold text-pine-950 sm:text-3xl">
              ¡Gracias, {nombre.split(" ")[0] || "vecino"}!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-pine-800">
              Registramos tu intención de aporte de{" "}
              <strong>{formatPesos(montoFinal)}</strong>
              {modo === "catalogo" ? (
                <> para <strong>{item.nombre.toLowerCase()}</strong> ({area.nombre})</>
              ) : (
                <> para apadrinar <strong>{conv.espacio}</strong></>
              )}
              . Cuando el equipo concilie la transferencia, te llega un mail de
              agradecimiento con el acceso a tu página personal.
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-sand-100 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-pine-600">
                Tu código de referencia
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-pine-950">
                {codigo}
              </p>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/mi-aporte/LH-2026-00341"
                className="w-full rounded-full bg-pine-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800 sm:w-auto"
              >
                Ver ejemplo de “Mi aporte”
              </Link>
              <Link
                href="/avances"
                className="w-full rounded-full border border-pine-300 px-7 py-3 text-sm font-semibold text-pine-800 transition-colors hover:bg-pine-50 sm:w-auto"
              >
                Seguir los avances
              </Link>
            </div>
          </div>
        )}

        {/* navegación */}
        {paso < 3 && (
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-pine-100 pt-6">
            <button
              type="button"
              onClick={() => setPaso(paso - 1)}
              disabled={paso === 0}
              className="rounded-full px-6 py-3 text-sm font-semibold text-pine-700 transition-colors hover:bg-pine-50 disabled:invisible"
            >
              ← Volver
            </button>
            <button
              type="button"
              onClick={() => setPaso(paso + 1)}
              disabled={!pasoValido}
              className="rounded-full bg-clay-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {paso === 2 ? "Ya transferí" : "Continuar →"}
            </button>
          </div>
        )}
      </div>

      {paso < 3 && montoFinal > 0 && (
        <p className="mt-4 text-center text-sm text-pine-700">
          Estás aportando{" "}
          <strong className="text-pine-950">{formatPesos(montoFinal)}</strong>
          {modo === "catalogo"
            ? ` — ${item.nombre.toLowerCase()} · ${area.nombre}`
            : ` — ${conv.espacio}`}
        </p>
      )}
    </div>
  );
}

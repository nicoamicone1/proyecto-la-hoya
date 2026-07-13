"use client";

import { useState } from "react";

const motivos = [
  { value: "consulta", label: "Consulta general" },
  { value: "donacion", label: "Sobre mi donación" },
  { value: "empresa", label: "Quiero sumar a mi empresa" },
  { value: "voluntariado", label: "Voluntariado" },
  { value: "prensa", label: "Prensa" },
];

export default function ContactForm({ motivoInicial }: { motivoInicial?: string }) {
  const [enviado, setEnviado] = useState(false);

  if (enviado) {
    return (
      <div className="rounded-3xl border border-pine-100 bg-white p-10 text-center shadow-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pine-100 text-pine-700" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-pine-950">
          ¡Mensaje enviado!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pine-800">
          Gracias por escribirnos. Te respondemos en menos de 48 horas hábiles.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 rounded-3xl border border-pine-100 bg-white p-7 shadow-sm sm:p-9"
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
    >
      <div>
        <label htmlFor="nombre" className="block text-sm font-semibold text-pine-900">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
          placeholder="Tu nombre"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-pine-900">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 w-full rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
          placeholder="tu@mail.com"
        />
      </div>
      <div>
        <label htmlFor="motivo" className="block text-sm font-semibold text-pine-900">
          Motivo
        </label>
        <select
          id="motivo"
          name="motivo"
          defaultValue={motivoInicial ?? "consulta"}
          className="mt-1.5 w-full rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
        >
          {motivos.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="mensaje" className="block text-sm font-semibold text-pine-900">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          required
          className="mt-1.5 w-full resize-y rounded-2xl border border-pine-200 bg-sand-50 px-4 py-3 text-pine-950 outline-none transition-colors focus:border-pine-500 focus:bg-white"
          placeholder="Contanos en qué te podemos ayudar"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-clay-500 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-clay-600"
      >
        Enviar mensaje
      </button>
    </form>
  );
}

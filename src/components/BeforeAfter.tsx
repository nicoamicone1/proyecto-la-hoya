"use client";

import { useState } from "react";
import ParkScene from "./ParkScene";

export default function BeforeAfter() {
  const [pos, setPos] = useState(55);

  return (
    <figure className="overflow-hidden rounded-3xl border border-pine-100 bg-white shadow-sm">
      <div className="relative aspect-[16/9] select-none">
        <ParkScene variant="manana" className="absolute inset-0 h-full w-full" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <ParkScene variant="hoy" className="absolute inset-0 h-full w-full" />
        </div>
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
          style={{ left: `${pos}%` }}
          aria-hidden
        >
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-pine-800" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
            </svg>
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-pine-950/70 px-3 py-1 text-xs font-semibold text-white">
          Hoy
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-pine-700/90 px-3 py-1 text-xs font-semibold text-white">
          Mañana
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          aria-label="Comparar el estado actual con el proyecto terminado"
        />
      </div>
      <figcaption className="px-5 py-3 text-center text-xs text-pine-700">
        Deslizá para comparar el predio hoy con el ecoparque proyectado.
        Ilustración de referencia — se reemplaza por fotografía y renders reales.
      </figcaption>
    </figure>
  );
}

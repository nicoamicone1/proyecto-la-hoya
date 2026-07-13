"use client";

import { useState } from "react";
import type { PreguntaFrecuente } from "@/data/types";

export default function Accordion({ items }: { items: PreguntaFrecuente[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-pine-100 rounded-3xl border border-pine-100 bg-white">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={open}
            >
              <span className="font-medium text-pine-950">{item.pregunta}</span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pine-100 text-pine-800 transition-transform ${
                  open ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            {open && (
              <p className="px-6 pb-6 text-sm leading-relaxed text-pine-800">
                {item.respuesta}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

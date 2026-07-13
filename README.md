# La Hoya — Plataforma web (MVP visual)

Plataforma de corresponsabilidad ciudadana del Ecoparque La Hoya (Yerba Buena, Tucumán).
MVP visual completo con datos simulados — el plan general vive en [`../PLAN.md`](../PLAN.md).

## Correr en local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Home — hero, 3 ejes, formas de participar, convocatorias activas, confianza, avances |
| `/proyecto` | Slider hoy/mañana, premisas, componentes del parque, etapas |
| `/participa` | Hub: catálogo simbólico, apadrinamiento, empresas, voluntariado |
| `/donar` | Wizard de donación en 4 pasos (transferencia + código de referencia) |
| `/avances` | El fondo, línea de tiempo de obra, reportes, FAQ |
| `/aliados` | Instituciones, empresas, organizaciones, historias |
| `/contacto` | Formulario simple (acepta `?motivo=` para preseleccionar) |
| `/mi-aporte/[codigo]` | Página privada por link directo — demo: `/mi-aporte/LH-2026-00341` |

## Dónde está cada cosa

- **Datos simulados**: `src/data/mock.ts` — convocatorias, catálogo, áreas, hitos, aliados, FAQ.
  Los tipos en `src/data/types.ts` son el contrato para la futura base (Supabase, Fase 2).
- **Componentes**: `src/components/` — Header (con botón Donar fijo), ProgressBar animada,
  ConvocatoriaCard, BeforeAfter, ParkScene (ilustración placeholder).
- **Design tokens**: `src/app/globals.css` — paleta `pine` (verde), `sand` (arena), `clay` (terracota);
  tipografías Fraunces (display) + Inter (texto).

## Qué es demo y qué es real

Todo lo visual es real. Es simulado: los montos y porcentajes, los datos bancarios,
el envío de formularios, la generación del código de referencia y los PDFs de reportes.
En Fase 2 cada módulo de `src/data/` se reemplaza por queries a Supabase sin tocar componentes.

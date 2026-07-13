// Contrato de datos del MVP. En Fase 2 estos tipos se espejan en Supabase
// y cada módulo de src/data se reemplaza por queries, sin tocar componentes.

export type AreaFuncional = {
  id: string;
  nombre: string;
  descripcion: string;
  avancePct: number;
  icono: "arbol" | "banco" | "sendero";
};

export type ItemCatalogo = {
  id: string;
  nombre: string;
  areaId: string;
  montos: number[];
  equivalencia: string;
  emoji: string;
};

export type Convocatoria = {
  id: string;
  espacio: string;
  descripcion: string;
  objetivoPesos: number;
  financiadoPct: number;
  estado: "abierta" | "alcanzada";
  tono: "pine" | "clay" | "sky";
};

export type Hito = {
  id: string;
  fecha: string;
  titulo: string;
  descripcion: string;
  etapa: number;
  cumplido: boolean;
};

export type Aliado = {
  id: string;
  nombre: string;
  tipo: "institucion" | "empresa" | "organizacion";
  rol: string;
  sigla: string;
  url?: string;
};

export type Reporte = {
  id: string;
  titulo: string;
  fecha: string;
  tipo: "rendicion" | "informe" | "acta";
};

export type PreguntaFrecuente = {
  id: string;
  pregunta: string;
  respuesta: string;
};

export type Aporte = {
  codigoReferencia: string;
  nombre: string;
  tipo: "catalogo" | "convocatoria";
  itemId?: string;
  convocatoriaId?: string;
  areaId?: string;
  monto: number;
  estado: "pendiente" | "confirmado";
  fecha: string;
};

import type {
  AreaFuncional,
  ItemCatalogo,
  Convocatoria,
  Hito,
  Aliado,
  Reporte,
  PreguntaFrecuente,
  Aporte,
} from "./types";

export const areas: AreaFuncional[] = [
  {
    id: "arbolado",
    nombre: "Arbolado y paisajismo",
    descripcion:
      "Plantación de especies nativas, recuperación de la flora del cerro y diseño paisajístico de bajo mantenimiento.",
    avancePct: 63,
    icono: "arbol",
  },
  {
    id: "mobiliario",
    nombre: "Mobiliario y descanso",
    descripcion:
      "Bancos, mesas, cestos y estaciones de sombra distribuidos en los puntos de encuentro del parque.",
    avancePct: 41,
    icono: "banco",
  },
  {
    id: "accesos",
    nombre: "Accesos y señalética",
    descripcion:
      "Ingresos accesibles, cartelería orientativa e interpretativa, y demarcación de senderos.",
    avancePct: 28,
    icono: "sendero",
  },
];

export const catalogo: ItemCatalogo[] = [
  {
    id: "arbol",
    nombre: "Un árbol nativo",
    areaId: "arbolado",
    montos: [15000, 30000, 60000],
    equivalencia:
      "Tu aporte equivale a la plantación y cuidado inicial de un árbol nativo del pedemonte.",
    emoji: "🌳",
  },
  {
    id: "banco",
    nombre: "Un banco de plaza",
    areaId: "mobiliario",
    montos: [40000, 80000, 160000],
    equivalencia:
      "Tu aporte equivale a un lugar de descanso y encuentro para todos los vecinos.",
    emoji: "🪑",
  },
  {
    id: "cesto",
    nombre: "Un cesto de residuos",
    areaId: "mobiliario",
    montos: [20000, 40000, 80000],
    equivalencia:
      "Tu aporte equivale a mantener el parque limpio y cuidado entre todos.",
    emoji: "🗑️",
  },
  {
    id: "mesa",
    nombre: "Una mesa comunitaria",
    areaId: "mobiliario",
    montos: [60000, 120000, 240000],
    equivalencia:
      "Tu aporte equivale a un espacio para compartir meriendas, juegos y tardes en familia.",
    emoji: "🧺",
  },
  {
    id: "senda",
    nombre: "Un tramo de sendero",
    areaId: "accesos",
    montos: [25000, 50000, 100000],
    equivalencia:
      "Tu aporte equivale a metros de caminería accesible para recorrer el parque.",
    emoji: "🚶",
  },
  {
    id: "cartel",
    nombre: "Señalética interpretativa",
    areaId: "accesos",
    montos: [18000, 36000, 72000],
    equivalencia:
      "Tu aporte equivale a cartelería que cuenta la historia natural del cerro.",
    emoji: "🪧",
  },
];

export const convocatorias: Convocatoria[] = [
  {
    id: "playground",
    espacio: "Playground infantil",
    descripcion:
      "Juegos integradores e inclusivos sobre superficie amortiguante, con sombra natural y mobiliario para familias.",
    objetivoPesos: 18000000,
    financiadoPct: 72,
    estado: "abierta",
    tono: "clay",
  },
  {
    id: "anfiteatro",
    espacio: "Anfiteatro natural",
    descripcion:
      "Gradas adaptadas a la pendiente del terreno para encuentros culturales, festivales y actividades comunitarias.",
    objetivoPesos: 32000000,
    financiadoPct: 45,
    estado: "abierta",
    tono: "pine",
  },
  {
    id: "canchas",
    espacio: "Áreas deportivas",
    descripcion:
      "Canchas multiuso y estaciones de calistenia abiertas a clubes, escuelas y vecinos.",
    objetivoPesos: 24000000,
    financiadoPct: 100,
    estado: "alcanzada",
    tono: "sky",
  },
  {
    id: "pista",
    espacio: "Pista de salud",
    descripcion:
      "Circuito aeróbico de 2,4 km con estaciones de ejercicio, iluminación bajo consumo y puntos de hidratación.",
    objetivoPesos: 15000000,
    financiadoPct: 31,
    estado: "abierta",
    tono: "pine",
  },
];

export const hitos: Hito[] = [
  {
    id: "h1",
    fecha: "Marzo 2026",
    titulo: "Firma del convenio de corresponsabilidad",
    descripcion:
      "Municipalidad de Yerba Buena, Meta Tucumán, CB y Atrio formalizan el modelo de gestión del fondo único.",
    etapa: 1,
    cumplido: true,
  },
  {
    id: "h2",
    fecha: "Abril 2026",
    titulo: "Apertura de la cuenta dedicada",
    descripcion:
      "Se constituye la cuenta única y exclusiva del proyecto, con auditoría externa y rendición periódica.",
    etapa: 1,
    cumplido: true,
  },
  {
    id: "h3",
    fecha: "Mayo 2026",
    titulo: "Limpieza y relevamiento del predio",
    descripcion:
      "Primeras jornadas de trabajo en el terreno: relevamiento topográfico, limpieza y censo de arbolado existente.",
    etapa: 1,
    cumplido: true,
  },
  {
    id: "h4",
    fecha: "Julio 2026",
    titulo: "Inicio de caminerías — Etapa 1",
    descripcion:
      "Comienza la construcción del primer tramo de senderos accesibles y la pista de salud.",
    etapa: 2,
    cumplido: false,
  },
  {
    id: "h5",
    fecha: "Octubre 2026",
    titulo: "Plantación comunitaria de 500 nativos",
    descripcion:
      "Jornada abierta de plantación junto a escuelas, empresas padrinas y vecinos.",
    etapa: 2,
    cumplido: false,
  },
  {
    id: "h6",
    fecha: "2027",
    titulo: "Playground y anfiteatro natural",
    descripcion:
      "Ejecución de los espacios apadrinados por convocatoria, según orden de financiamiento.",
    etapa: 3,
    cumplido: false,
  },
];

export const aliados: Aliado[] = [
  {
    id: "muni",
    nombre: "Municipalidad de Yerba Buena",
    tipo: "institucion",
    rol: "Titular del predio y garante institucional del proyecto.",
    sigla: "YB",
  },
  {
    id: "meta",
    nombre: "Meta Tucumán",
    tipo: "institucion",
    rol: "Coordinación estratégica y articulación público-privada.",
    sigla: "MT",
  },
  {
    id: "cb",
    nombre: "CB",
    tipo: "institucion",
    rol: "Administración del fondo y control de gestión.",
    sigla: "CB",
  },
  {
    id: "atrio",
    nombre: "Atrio",
    tipo: "institucion",
    rol: "Desarrollo urbano, masterplan y dirección técnica.",
    sigla: "AT",
  },
  {
    id: "emp1",
    nombre: "Constructora del Cerro",
    tipo: "empresa",
    rol: "Padrino del área deportiva — aporte de materiales y equipos.",
    sigla: "CC",
  },
  {
    id: "emp2",
    nombre: "Vivero Tucumán Nativo",
    tipo: "empresa",
    rol: "Provisión de especies nativas para el plan de arbolado.",
    sigla: "VN",
  },
  {
    id: "org1",
    nombre: "Fundación Cerro Limpio",
    tipo: "organizacion",
    rol: "Jornadas de limpieza y educación ambiental.",
    sigla: "FC",
  },
  {
    id: "org2",
    nombre: "Vecinos por La Hoya",
    tipo: "organizacion",
    rol: "Red vecinal de difusión, voluntariado y cuidado del espacio.",
    sigla: "VH",
  },
];

export const reportes: Reporte[] = [
  {
    id: "r1",
    titulo: "Rendición de cuentas — 1er trimestre 2026",
    fecha: "Abril 2026",
    tipo: "rendicion",
  },
  {
    id: "r2",
    titulo: "Informe de avance de obra — Etapa 1",
    fecha: "Junio 2026",
    tipo: "informe",
  },
  {
    id: "r3",
    titulo: "Acta de constitución del fondo",
    fecha: "Marzo 2026",
    tipo: "acta",
  },
];

export const faq: PreguntaFrecuente[] = [
  {
    id: "f1",
    pregunta: "¿A dónde va mi aporte?",
    respuesta:
      "Todos los aportes ingresan a una cuenta única y dedicada, exclusiva del proyecto La Hoya. Se administra de forma conjunta entre la Municipalidad de Yerba Buena, Meta Tucumán, CB y Atrio, con rendiciones periódicas publicadas en esta plataforma.",
  },
  {
    id: "f2",
    pregunta: "Si dono un árbol, ¿me muestran mi árbol?",
    respuesta:
      "No. El aporte simbólico representa el impacto de tu contribución, no la compra del objeto. Tu aporte suma al avance de su área funcional — por ejemplo, Arbolado y Paisajismo — y podés seguir ese avance desde tu página Mi aporte.",
  },
  {
    id: "f3",
    pregunta: "¿Qué pasa si una convocatoria supera su objetivo?",
    respuesta:
      "El excedente se destina al desarrollo general del parque o a la etapa siguiente del mismo espacio. Esta regla es pública y forma parte del funcionamiento del fondo.",
  },
  {
    id: "f4",
    pregunta: "¿Por qué se dona por transferencia y no con tarjeta?",
    respuesta:
      "Para que el 100% de tu aporte llegue al fondo, sin comisiones de intermediarios. Al completar el formulario recibís un código de referencia único; el equipo concilia tu transferencia y te confirma por mail.",
  },
  {
    id: "f5",
    pregunta: "¿Las empresas pueden poner publicidad en el parque?",
    respuesta:
      "El espacio sigue siendo público: el reconocimiento nunca lo convierte en publicidad privada. Las empresas padrinas reciben mención institucional, presencia en la sección Aliados y una placa discreta en el espacio.",
  },
  {
    id: "f6",
    pregunta: "¿Cada cuánto recibo novedades?",
    respuesta:
      "No enviamos boletines fijos: cada mail responde a un evento real — un hito cumplido, un informe publicado o una nueva convocatoria. En total, entre 4 y 8 comunicaciones al año.",
  },
];

export const aportesEjemplo: Aporte[] = [
  {
    codigoReferencia: "LH-2026-00341",
    nombre: "María Fernández",
    tipo: "catalogo",
    itemId: "arbol",
    areaId: "arbolado",
    monto: 30000,
    estado: "confirmado",
    fecha: "12 de junio de 2026",
  },
];

export const formatPesos = (n: number) =>
  "$" + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });

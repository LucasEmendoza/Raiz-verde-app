import type { CompanyProfile, Obligation, WasteType } from './model'

export interface Sector {
  id: string
  nombre: string
  ciiu: string
  wasteDefaults: WasteType[]
  nota: string
}

export const SECTORES: Sector[] = [
  {
    id: 'taller-automotriz',
    nombre: 'Taller automotriz',
    ciiu: '4520',
    wasteDefaults: ['respel', 'baterias', 'aceites', 'llantas', 'vertimientos'],
    nota: 'RESPEL (aceites, filtros, estopas, baterías, solventes), baterías (Res. 799/2025), llantas, aceites usados, vertimientos, código de colores.',
  },
  {
    id: 'comercio-lubricantes',
    nombre: 'Comercio de lubricantes, repuestos y baterías',
    ciiu: '4530 / 4732',
    wasteDefaults: ['baterias', 'llantas', 'aceites', 'envases'],
    nota: 'Posconsumo (baterías, llantas, aceites, envases), REP de envases si es productor o importador, código de colores.',
  },
  {
    id: 'restaurantes-alimentos',
    nombre: 'Restaurantes y alimentos',
    ciiu: '5611 / 1081',
    wasteDefaults: ['organicos', 'grasas', 'plastico-un-solo-uso', 'envases', 'papel-carton'],
    nota: 'Separación orgánicos/aprovechables/no aprovechables, grasas y vertimientos, envases y plásticos de un solo uso (Ley 2232).',
  },
  {
    id: 'construccion',
    nombre: 'Construcción',
    ciiu: '4111 / 4390',
    wasteDefaults: ['rcd', 'respel'],
    nota: 'RCD (Res. 472/2017 y 1257/2021), reportes trimestrales si es gran generador, RESPEL de obra, ruido y emisiones.',
  },
  {
    id: 'manufactura',
    nombre: 'Metalmecánica, plásticos y manufactura',
    ciiu: '2599 / 2220',
    wasteDefaults: ['respel', 'vertimientos', 'emisiones', 'plastico-un-solo-uso'],
    nota: 'RESPEL, vertimientos, emisiones, REP y plásticos de un solo uso si fabrica o importa, código de colores.',
  },
  {
    id: 'salud',
    nombre: 'Salud (clínicas, IPS, laboratorios)',
    ciiu: '8610 / 8621',
    wasteDefaults: ['residuos-salud', 'respel', 'medicamentos', 'vertimientos'],
    nota: 'Residuos de atención en salud (Decreto 780/2016), RESPEL, vertimientos, posconsumo de medicamentos.',
  },
  {
    id: 'oficinas-servicios',
    nombre: 'Oficinas y servicios',
    ciiu: '6201 y similares',
    wasteDefaults: ['raee', 'pilas-bombillas', 'papel-carton'],
    nota: 'Código de colores, RAEE, bombillas y pilas, PGIRS local; Ley del Árbol si es mediana o grande.',
  },
  {
    id: 'otro',
    nombre: 'Otra actividad económica',
    ciiu: '',
    wasteDefaults: ['papel-carton'],
    nota: 'Obligaciones comunes: código de colores, PGIRS local y Ley del Árbol según tamaño.',
  },
]

export const MUNICIPIOS = [
  'Medellín', 'Bello', 'Itagüí', 'Envigado', 'Sabaneta',
  'La Estrella', 'Caldas', 'Copacabana', 'Girardota', 'Barbosa',
]

export const TIPOS_RESIDUO: { id: WasteType; label: string; hint: string }[] = [
  { id: 'respel', label: 'Residuos peligrosos (RESPEL)', hint: 'Aceites usados, solventes, pinturas, estopas contaminadas, baterías, luminarias' },
  { id: 'baterias', label: 'Baterías plomo-ácido', hint: 'Acumuladores usados — Res. 799 de 2025, vigente desde 2026' },
  { id: 'llantas', label: 'Llantas usadas', hint: 'Sistemas de recolección selectiva de llantas' },
  { id: 'aceites', label: 'Aceites lubricantes usados', hint: 'Res. 316 de 2018' },
  { id: 'rcd', label: 'Escombros y construcción (RCD)', hint: 'Res. 472 de 2017 / 1257 de 2021' },
  { id: 'envases', label: 'Envases y empaques (productor/importador)', hint: 'Plan de gestión REP — Res. 1407 de 2018 / 803 de 2024' },
  { id: 'plastico-un-solo-uso', label: 'Plásticos de un solo uso (fabricante/importador)', hint: 'Ley 2232 de 2022' },
  { id: 'organicos', label: 'Orgánicos aprovechables', hint: 'Separación en la fuente' },
  { id: 'grasas', label: 'Grasas y aceites de cocina', hint: 'Vertimientos — Res. 631 de 2015' },
  { id: 'raee', label: 'RAEE (equipos electrónicos)', hint: 'Ley 1672 de 2013 / Res. 1512 de 2010' },
  { id: 'medicamentos', label: 'Medicamentos vencidos', hint: 'Res. 371 de 2009' },
  { id: 'pilas-bombillas', label: 'Pilas y bombillas', hint: 'Res. 1297 y 1511 de 2010' },
  { id: 'papel-carton', label: 'Papel, cartón y aprovechables comunes', hint: 'Rutas selectivas del PGIRS' },
  { id: 'vidrio', label: 'Vidrio', hint: 'Separación en la fuente' },
  { id: 'residuos-salud', label: 'Residuos de atención en salud', hint: 'Decreto 780 de 2016' },
  { id: 'vertimientos', label: 'Vertimientos a alcantarillado o cuerpos de agua', hint: 'Res. 631 de 2015 — requiere permiso' },
  { id: 'emisiones', label: 'Emisiones atmosféricas / fuentes fijas', hint: 'Res. 909 de 2008' },
]

interface ObligationRule extends Obligation {
  applies: (p: CompanyProfile) => boolean
}

const always = () => true
const medianaGrande = (p: CompanyProfile) => p.size === 'mediana' || p.size === 'grande'

export const OBLIGATION_RULES: ObligationRule[] = [
  // ─── Obligaciones comunes ──────────────────────────────────────────────
  {
    id: 'sep-fuente', tema: 'Residuos ordinarios y aprovechables',
    titulo: 'Separar en la fuente con el código de colores',
    detalle: 'Verde para orgánicos aprovechables, negro para no aprovechables y blanco para aprovechables. Obligatorio en todo establecimiento desde el 1 de enero de 2021.',
    fuente: 'Res. 2184 de 2019', frecuencia: 'continua', prioridad: 'alta', applies: always,
  },
  {
    id: 'rutas-selectivas', tema: 'Residuos ordinarios y aprovechables',
    titulo: 'Usar las rutas selectivas del municipio',
    detalle: 'Aprovechar las rutas y esquemas de reciclaje definidos por el municipio. En Medellín consultar el PGIRS 2024-2027 y la ruta selectiva del sector.',
    fuente: 'PGIRS Medellín 2024-2027', frecuencia: 'continua', prioridad: 'media', applies: always,
  },
  {
    id: 'alinear-pgirs', tema: 'Residuos ordinarios y aprovechables',
    titulo: 'Alinear la gestión con el PGIRS regional',
    detalle: 'Adoptar prácticas coherentes con las metas del Plan de Gestión Integral de Residuos Sólidos del Valle de Aburrá.',
    fuente: 'Acuerdo Metropolitano 23 de 2018', frecuencia: 'continua', prioridad: 'informativa', applies: always,
  },
  {
    id: 'no-comparendo', tema: 'Residuos ordinarios y aprovechables',
    titulo: 'Evitar el comparendo ambiental',
    detalle: 'No disponer residuos en espacio público fuera de horarios o formas autorizadas. El incumplimiento genera multas.',
    fuente: 'Leyes 1259 de 2008 y 1466 de 2011', frecuencia: 'continua', prioridad: 'alta', applies: always,
  },
  {
    id: 'capacitacion-sep', tema: 'Residuos ordinarios y aprovechables',
    titulo: 'Capacitar al personal en separación en la fuente',
    detalle: 'Jornada anual de capacitación del equipo en el código de colores y manejo de aprovechables.',
    fuente: 'Res. 2184 de 2019 / PGIRS', frecuencia: 'anual', prioridad: 'media', applies: always,
  },
  // ─── RESPEL ────────────────────────────────────────────────────────────
  {
    id: 'respel-gestion', tema: 'Residuos peligrosos (RESPEL)',
    titulo: 'Garantizar la gestión integral de sus RESPEL',
    detalle: 'El generador es responsable de sus residuos peligrosos hasta su disposición final. No pueden entregarse al servicio público de aseo.',
    fuente: 'Decreto 1076/2015, art. 2.2.6.1.3.1', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('respel') || p.wasteTypes.includes('residuos-salud'),
  },
  {
    id: 'respel-registro', tema: 'Residuos peligrosos (RESPEL)',
    titulo: 'Registrarse y reportar anualmente como generador RESPEL',
    detalle: 'Obligatorio cuando se generan 10 kg/mes o más (media móvil de los últimos 6 meses). En el AMVA se solicita la inscripción por carta y se reporta en el aplicativo del IDEAM. El AMVA ha sancionado a establecimientos que no reportan.',
    fuente: 'Decreto 1076/2015, art. 2.2.6.1.6.2.28', frecuencia: 'anual', prioridad: 'alta',
    applies: (p) => p.generaRespel10kg,
  },
  {
    id: 'respel-almacen', tema: 'Residuos peligrosos (RESPEL)',
    titulo: 'Envasar, rotular y almacenar de forma segura',
    detalle: 'Separar los residuos peligrosos de los ordinarios, rotularlos y almacenarlos en condiciones seguras.',
    fuente: 'Decreto 1076/2015, Título 6', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('respel'),
  },
  {
    id: 'respel-gestores', tema: 'Residuos peligrosos (RESPEL)',
    titulo: 'Entregar solo a gestores con licencia ambiental',
    detalle: 'Contratar únicamente gestores cuya licencia ambiental cubra el residuo; conservar los certificados de cada entrega.',
    fuente: 'Decreto 1076/2015, Título 6', frecuencia: 'por-entrega', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('respel') || p.wasteTypes.includes('residuos-salud'),
  },
  {
    id: 'medir-respel', tema: 'Residuos peligrosos (RESPEL)',
    titulo: 'Medir la generación mensual de RESPEL',
    detalle: 'Pesar y registrar cada mes los residuos peligrosos generados para decidir si debe registrarse como generador (umbral de 10 kg/mes).',
    fuente: 'Lista de verificación anual', frecuencia: 'mensual', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('respel'),
  },
  // ─── RCD ───────────────────────────────────────────────────────────────
  {
    id: 'rcd-pma', tema: 'Residuos de construcción (RCD)',
    titulo: 'Formular e implementar el Programa de Manejo Ambiental de RCD',
    detalle: 'El gran generador debe formularlo, implementarlo y mantenerlo actualizado durante toda la obra.',
    fuente: 'Res. 1257 de 2021', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('rcd') && p.esGranGeneradorRcd,
  },
  {
    id: 'rcd-meta', tema: 'Residuos de construcción (RCD)',
    titulo: 'Cumplir la meta de aprovechamiento de RCD',
    detalle: 'Aprovechar un porcentaje en peso de los RCD según la categoría del municipio de la obra.',
    fuente: 'Res. 1257 de 2021, art. 19', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('rcd') && p.esGranGeneradorRcd,
  },
  {
    id: 'rcd-reporte', tema: 'Residuos de construcción (RCD)',
    titulo: 'Reportar RCD trimestralmente a la autoridad ambiental',
    detalle: 'Reportar al final de cada trimestre durante la obra, con los anexos I, II, V, VI y VII. El AMVA publica formatos de inscripción y reporte.',
    fuente: 'Res. 1257 de 2021 / AMVA RCD-1-2024', frecuencia: 'trimestral', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('rcd') && p.esGranGeneradorRcd,
  },
  {
    id: 'rcd-inscripcion', tema: 'Residuos de construcción (RCD)',
    titulo: 'Inscribirse como generador de RCD ante el AMVA',
    detalle: 'Inscripción y reporte mediante los formatos publicados por el Área Metropolitana del Valle de Aburrá.',
    fuente: 'AMVA, RCD-1-2024', frecuencia: 'única', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('rcd'),
  },
  // ─── Envases / plásticos ───────────────────────────────────────────────
  {
    id: 'rep-envases', tema: 'Envases, empaques y plásticos',
    titulo: 'Vincularse a un plan de gestión ambiental de envases y empaques (REP)',
    detalle: 'Los productores de envases y empaques deben presentar o vincularse a un plan REP y reportar periódicamente.',
    fuente: 'Res. 1407/2018; Res. 803/2024', frecuencia: 'anual', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('envases'),
  },
  {
    id: 'plasticos-ley', tema: 'Envases, empaques y plásticos',
    titulo: 'Cumplir la Ley 2232 de 2022 sobre plásticos de un solo uso',
    detalle: 'La ley prohíbe progresivamente ciertos productos; las prohibiciones de los numerales 1, 2, 3, 6, 7 y 11 se aplican a los dos años de su entrada en vigencia y el resto sigue un calendario escalonado.',
    fuente: 'Ley 2232/2022, art. 5; Res. 803/2024', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('plastico-un-solo-uso'),
  },
  // ─── Posconsumo ────────────────────────────────────────────────────────
  {
    id: 'baterias-res799', tema: 'Posconsumo y baterías',
    titulo: 'Participar en los sistemas de recolección y gestión de baterías BUPA',
    detalle: 'Entregar las baterías usadas plomo-ácido a los sistemas de recolección y gestión regulados; la Resolución 799 de 2025 rige desde el 1 de enero de 2026.',
    fuente: 'Res. 799 de 2025', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('baterias'),
  },
  {
    id: 'llantas-pos', tema: 'Posconsumo y baterías',
    titulo: 'Entregar llantas usadas a sistemas posconsumo autorizados',
    detalle: 'Participar en los sistemas de recolección selectiva de llantas; los productores deben participar en planes colectivos o individuales.',
    fuente: 'Res. 1326 de 2017', frecuencia: 'continua', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('llantas'),
  },
  {
    id: 'aceites-pos', tema: 'Posconsumo y baterías',
    titulo: 'Gestionar aceites lubricantes usados por canales autorizados',
    detalle: 'Entregar solo a gestores autorizados de aceites lubricantes usados.',
    fuente: 'Res. 316 de 2018', frecuencia: 'continua', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('aceites'),
  },
  {
    id: 'raee-pos', tema: 'Posconsumo y baterías',
    titulo: 'Entregar RAEE a sistemas posconsumo o gestores autorizados',
    detalle: 'Aparatos eléctricos y electrónicos al final de su vida útil deben entregarse a sistemas posconsumo o gestores autorizados.',
    fuente: 'Ley 1672 de 2013; Res. 1512 de 2010', frecuencia: 'continua', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('raee'),
  },
  {
    id: 'pilas-pos', tema: 'Posconsumo y baterías',
    titulo: 'Entregar pilas, acumuladores y bombillas por canales posconsumo',
    detalle: 'Pilas y acumuladores (Res. 1297 de 2010) y bombillas (Res. 1511 de 2010) deben entregarse a sistemas de recolección selectiva.',
    fuente: 'Res. 1297 y 1511 de 2010', frecuencia: 'continua', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('pilas-bombillas'),
  },
  {
    id: 'medicamentos-pos', tema: 'Posconsumo y baterías',
    titulo: 'Disponer medicamentos vencidos por el canal posconsumo',
    detalle: 'Los medicamentos vencidos no deben desecharse con residuos comunes ni vertirse; entregarlos a puntos de retorno o gestores autorizados.',
    fuente: 'Res. 371 de 2009', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('medicamentos'),
  },
  // ─── Vertimientos / emisiones ──────────────────────────────────────────
  {
    id: 'permiso-vertimiento', tema: 'Vertimientos y emisiones',
    titulo: 'Contar con permiso de vertimientos y cumplir los límites',
    detalle: 'Solicitar el permiso ante la autoridad ambiental y verter dentro de los límites máximos permisibles (Res. 631 de 2015).',
    fuente: 'Decreto 1076/2015; Res. 631 de 2015', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('vertimientos') || p.wasteTypes.includes('grasas'),
  },
  {
    id: 'emisiones-fuentes', tema: 'Vertimientos y emisiones',
    titulo: 'Cumplir los límites de emisiones de fuentes fijas',
    detalle: 'Las fuentes fijas de emisión deben cumplir los límites de la Res. 909 de 2008 y los estándares de ruido de la Res. 627 de 2006.',
    fuente: 'Res. 909 de 2008 / Res. 627 de 2006', frecuencia: 'continua', prioridad: 'media',
    applies: (p) => p.wasteTypes.includes('emisiones'),
  },
  // ─── Salud ─────────────────────────────────────────────────────────────
  {
    id: 'salud-dec780', tema: 'Residuos de atención en salud',
    titulo: 'Gestionar los residuos de atención en salud según el Decreto 780',
    detalle: 'Separación, almacenamiento y disposición de residuos generados en la atención en salud conforme al Decreto Único Sector Salud.',
    fuente: 'Decreto 780 de 2016', frecuencia: 'continua', prioridad: 'alta',
    applies: (p) => p.wasteTypes.includes('residuos-salud'),
  },
  // ─── Ley del Árbol ─────────────────────────────────────────────────────
  {
    id: 'ley-arbol-programa', tema: 'Ley del Árbol (Ley 2173 de 2021)',
    titulo: 'Presentar el programa de siembra ante la autoridad ambiental',
    detalle: 'Mínimo 2 árboles por cada empleado con contrato laboral activo al 31 de diciembre del año anterior. Solo especies nativas, con material de viveros registrados ante el ICA. La empresa asume todos los costos, con mantenimiento por 2 años.',
    fuente: 'Ley 2173 de 2021; Res. 1491 de 2025', frecuencia: 'anual', prioridad: 'alta',
    applies: medianaGrande,
  },
  {
    id: 'ley-arbol-certificado', tema: 'Ley del Árbol (Ley 2173 de 2021)',
    titulo: 'Obtener el certificado "Siembra Vida Empresarial"',
    detalle: 'Acredita la siembra tras la verificación de georreferenciación, especies nativas y viveros ICA. Se requiere certificación del representante legal sobre el número de trabajadores válidos.',
    fuente: 'Res. 1491 de 2025', frecuencia: 'anual', prioridad: 'media',
    applies: medianaGrande,
  },
  {
    id: 'ley-arbol-areas', tema: 'Ley del Árbol (Ley 2173 de 2021)',
    titulo: 'Verificar las Áreas de Vida del municipio',
    detalle: 'Las siembras se realizan en las Áreas de Vida que delimiten los municipios con las autoridades ambientales. Si el municipio aún no las ha delimitado, la autoridad ambiental orienta con lineamientos transitorios.',
    fuente: 'Res. 1491 de 2025', frecuencia: 'anual', prioridad: 'informativa',
    applies: medianaGrande,
  },
]

export function buildObligations(p: CompanyProfile): Obligation[] {
  return OBLIGATION_RULES.filter((r) => r.applies(p)).map(({ applies, ...o }) => o)
}

export const FRECUENCIAS: Record<Obligation['frecuencia'], string> = {
  'única': 'Única',
  'mensual': 'Mensual',
  'trimestral': 'Trimestral',
  'anual': 'Anual',
  'continua': 'Permanente',
  'por-entrega': 'Por cada entrega',
}

export interface ChecklistItem {
  id: string
  tarea: string
  frecuencia: string
  normaRef?: string
}

export const CHECKLIST_ANUAL: ChecklistItem[] = [
  { id: 'chk-medicion', tarea: 'Medir la generación mensual de residuos peligrosos y decidir si debe registrarse', frecuencia: 'Mensual' },
  { id: 'chk-ideam', tarea: 'Reportar en el aplicativo del IDEAM (RESPEL/RUA)', frecuencia: 'Anual', normaRef: 'Decreto 1076/2015' },
  { id: 'chk-gestor', tarea: 'Verificar licencia vigente del gestor y archivar certificados de cada entrega', frecuencia: 'Cada entrega' },
  { id: 'chk-rcd', tarea: 'Reportar RCD a la autoridad ambiental (grandes generadores)', frecuencia: 'Trimestral', normaRef: 'Res. 1257/2021' },
  { id: 'chk-rep', tarea: 'Revisar el plan REP y los sistemas posconsumo aplicables', frecuencia: 'Anual', normaRef: 'Res. 1407/2018' },
  { id: 'chk-capacita', tarea: 'Capacitar al personal en separación en la fuente', frecuencia: 'Anual', normaRef: 'Res. 2184/2019' },
  { id: 'chk-arboles', tarea: 'Calcular árboles a sembrar (empleados al 31 de diciembre × 2) y presentar el programa', frecuencia: 'Anual', normaRef: 'Ley 2173/2021' },
  { id: 'chk-normas', tarea: 'Revisar cambios normativos y actualizar la matriz de obligaciones', frecuencia: 'Trimestral' },
]

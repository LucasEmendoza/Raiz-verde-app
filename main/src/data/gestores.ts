import type { WasteType } from './model'

export interface GestorCategoria {
  id: string
  residuos: WasteType[]
  nombre: string
  descripcion: string
  requisitoClave: string
  dondeVerificar: string
  urlVerificacion: string
}

export const GESTORES: GestorCategoria[] = [
  {
    id: 'gest-respel',
    residuos: ['respel', 'residuos-salud'],
    nombre: 'Gestores de residuos peligrosos (RESPEL)',
    descripcion: 'Empresas con licencia ambiental que recolectan, transportan, tratan y disponen residuos peligrosos: aceites usados, solventes, pinturas, estopas contaminadas, residuos de atención en salud.',
    requisitoClave: 'Licencia ambiental vigente que cubra expresamente el residuo a gestionar (Decreto 1076/2015, Título 6). Exigir el certificado de cada entrega.',
    dondeVerificar: 'Registro de generadores y gestores RESPEL — IDEAM (aplicativo RUA) y AMVA.',
    urlVerificacion: 'https://www.ideam.gov.co/',
  },
  {
    id: 'gest-rcd',
    residuos: ['rcd'],
    nombre: 'Gestores de RCD (escombros y construcción)',
    descripcion: 'Gestores con inscripción ante el AMVA para recolección, aprovechamiento y disposición de residuos de construcción y demolición.',
    requisitoClave: 'Inscripción como gestor de RCD ante el AMVA y cumplimiento de metas de aprovechamiento (Res. 1257/2021).',
    dondeVerificar: 'Formatos e inscripción de gestores RCD — Área Metropolitana del Valle de Aburrá.',
    urlVerificacion: 'https://www.metropol.gov.co/ambiental/residuos-solidos/Paginas/Gestion-RCD.aspx',
  },
  {
    id: 'gest-aprovechables',
    residuos: ['papel-carton', 'vidrio', 'organicos'],
    nombre: 'Aprovechadores y recicladores de oficio',
    descripcion: 'Organizaciones de recicladores de oficio formalizadas que compran y aprovechan papel, cartón, vidrio, plásticos y orgánicos.',
    requisitoClave: 'Registro ante la autoridad ambiental como aprovechador (Decreto 596 de 2016); contratos de aprovechamiento que certifiquen destino del material.',
    dondeVerificar: 'Registro de organizaciones de recicladores — AMVA y alcaldías del Valle de Aburrá.',
    urlVerificacion: 'https://www.metropol.gov.co/ambiental/residuos-solidos/Paginas/default.aspx',
  },
  {
    id: 'gest-posconsumo',
    residuos: ['baterias', 'llantas', 'aceites', 'raee', 'pilas-bombillas', 'medicamentos', 'envases'],
    nombre: 'Sistemas posconsumo y planes REP',
    descripcion: 'Sistemas de recolección selectiva y planes de responsabilidad extendida del productor para baterías, llantas, aceites, RAEE, pilas, medicamentos y envases.',
    requisitoClave: 'Sistemas registrados ante MADS/ANLA (Res. 1407/2018, Res. 1326/2017, Res. 799/2025, Res. 371/2009).',
    dondeVerificar: 'Registro de sistemas posconsumo y planes REP — MADS y ANLA.',
    urlVerificacion: 'https://www.minambiente.gov.co/',
  },
  {
    id: 'gest-vertimientos',
    residuos: ['vertimientos', 'grasas'],
    nombre: 'Gestión de vertimientos y trampas de grasa',
    descripcion: 'Servicios de mantenimiento de trampas de grasa, tratamiento de aguas residuales y laboratorios de monitoreo de vertimientos.',
    requisitoClave: 'Permiso de vertimientos ante la autoridad ambiental y reportes dentro de los límites de la Res. 631 de 2015.',
    dondeVerificar: 'Permisos y trámites — AMVA (autoridad ambiental urbana).',
    urlVerificacion: 'https://www.metropol.gov.co/',
  },
]

export type CompanySize = 'micro' | 'pequena' | 'mediana' | 'grande'

export type WasteType =
  | 'respel'        // residuos peligrosos
  | 'baterias'      // baterías plomo-ácido
  | 'llantas'
  | 'aceites'       // aceites lubricantes usados
  | 'rcd'           // residuos construcción y demolición
  | 'envases'       // envases y empaques (productor)
  | 'plastico-un-solo-uso' // fabricante/importador
  | 'organicos'
  | 'grasas'
  | 'raee'
  | 'medicamentos'
  | 'pilas-bombillas'
  | 'papel-carton'
  | 'vidrio'
  | 'residuos-salud' // residuos atención en salud
  | 'vertimientos'
  | 'emisiones'

export interface CompanyProfile {
  nombre: string
  nit: string
  sectorId: string
  ciiu: string
  size: CompanySize
  municipio: string
  empleados: number
  wasteTypes: WasteType[]
  generaRespel10kg: boolean // genera 10 kg o más al mes de RESPEL
  esGranGeneradorRcd: boolean
  empleadosActivos: number // contratos laborales activos al 31 dic (Ley del Árbol)
}

export type ObligationStatus = 'pendiente' | 'en-tramite' | 'cumplido'

export interface Obligation {
  id: string
  tema: string
  titulo: string
  detalle: string
  fuente: string
  frecuencia: 'única' | 'mensual' | 'trimestral' | 'anual' | 'continua' | 'por-entrega'
  prioridad: 'alta' | 'media' | 'informativa'
}

export type ObligationMap = Record<string, ObligationStatus>

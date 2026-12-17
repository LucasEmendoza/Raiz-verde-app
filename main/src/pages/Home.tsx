import { Link } from 'react-router'
import { ArrowRight, ClipboardCheck, BookOpen, Network, ShieldCheck, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SECTORES } from '@/data/catalog'

const DEMO_PLAN = [
  { tema: 'Residuos peligrosos', titulo: 'Registrarse y reportar anualmente como generador RESPEL', fuente: 'Decreto 1076/2015', estado: 'en-tramite' as const },
  { tema: 'Residuos peligrosos', titulo: 'Entregar solo a gestores con licencia ambiental', fuente: 'Decreto 1076/2015, Título 6', estado: 'pendiente' as const },
  { tema: 'Ley del Árbol', titulo: 'Presentar el programa de siembra ante la autoridad ambiental', fuente: 'Ley 2173/2021', estado: 'pendiente' as const },
  { tema: 'Ordinarios y aprovechables', titulo: 'Separar en la fuente con el código de colores', fuente: 'Res. 2184/2019', estado: 'cumplido' as const },
]

const ESTADO_STYLE: Record<string, { label: string; cls: string }> = {
  pendiente: { label: 'Pendiente', cls: 'bg-warning/15 text-[#8a5a00] border-warning/40' },
  'en-tramite': { label: 'En trámite', cls: 'bg-secondary/25 text-[#09352e] border-secondary' },
  cumplido: { label: 'Cumplido', cls: 'bg-primary/10 text-primary border-primary/40' },
}

const PASOS = [
  {
    n: '01',
    icon: ClipboardCheck,
    titulo: 'Diagnóstico en minutos',
    texto: 'Ingresa tu actividad económica (CIIU), tamaño de empresa y los residuos que generas. El sistema cruza tu perfil con la normatividad ambiental vigente del Valle de Aburrá.',
  },
  {
    n: '02',
    icon: BookOpen,
    titulo: 'Matriz de obligaciones y plan de acción',
    texto: 'Recibes la lista exacta de obligaciones que aplican a tu empresa, con la fuente normativa de cada una, frecuencia y un tablero para hacer seguimiento del cumplimiento.',
  },
  {
    n: '03',
    icon: Network,
    titulo: 'Conexión con gestores verificados',
    texto: 'Te conectamos con los gestores ambientales adecuados para cada uno de tus residuos, con los requisitos que debes exigirles y dónde verificar sus licencias.',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="texture-noise bg-[#85C093]">
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
            <div>
              <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-[#09352e]/70 mb-5">
                Cumplimiento ambiental · Empresas del Valle de Aburrá
              </p>
              <h1 className="font-display font-semibold text-[#09352e] text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight">
                ¿Qué normas ambientales le aplican a tu empresa?{' '}
                <em className="font-medium">Descúbrelo hoy y cúmplelas con un plan.</em>
              </h1>
              <p className="mt-6 text-[#09352e]/80 text-lg leading-relaxed max-w-xl">
                Raíz Verde convierte la normatividad ambiental de Medellín y el Valle de Aburrá en un
                diagnóstico claro, un plan de acción paso a paso y una red de gestores verificados para tus residuos.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild className="font-grotesk tracking-wide">
                  <Link to="/diagnostico">
                    Hacer mi diagnóstico <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="font-grotesk tracking-wide border-[#09352e]/40 text-[#09352e] hover:bg-[#09352e]/5 hover:text-[#09352e]">
                  <Link to="/normatividad">Ver normatividad</Link>
                </Button>
              </div>
              <p className="mt-5 text-xs text-[#09352e]/60 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Basado en la guía normativa de residuos del Valle de Aburrá · corte diciembre 2026
              </p>
            </div>

            {/* Dashboard preview (demo data) */}
            <div className="bg-[#09352e] text-white rounded-xl border border-[#09352e] shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <div>
                  <p className="font-grotesk text-[10px] tracking-[0.22em] uppercase text-white/50">Mi plan de cumplimiento</p>
                  <p className="font-display text-lg mt-0.5">Taller La 65 — ejemplo</p>
                </div>
                <Badge className="bg-[#85C093]/20 text-[#c9ecd2] border-[#85C093]/40 font-grotesk">
                  9 obligaciones activas
                </Badge>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[38%] bg-[#85C093] rounded-full" />
                  </div>
                  <span className="font-grotesk text-xs text-white/70">38%</span>
                </div>
                <ul className="space-y-2.5 pt-1">
                  {DEMO_PLAN.map((o) => (
                    <li key={o.titulo} className="bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-grotesk tracking-wider uppercase text-white/45">{o.tema}</span>
                        <Badge variant="outline" className={`text-[10px] font-grotesk border ${ESTADO_STYLE[o.estado].cls}`}>
                          {ESTADO_STYLE[o.estado].label}
                        </Badge>
                      </div>
                      <p className="text-sm mt-1 leading-snug">{o.titulo}</p>
                      <p className="text-[11px] text-white/40 mt-1 font-grotesk">{o.fuente}</p>
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-white/40 pt-1 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" /> Vista de demostración — crea tu propio plan gratis
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight max-w-2xl">
          Del diagnóstico al cumplimiento, en tres pasos
        </h2>
        <div className="mt-10 grid gap-px bg-border border border-border rounded-xl overflow-hidden md:grid-cols-3">
          {PASOS.map((p) => (
            <div key={p.n} className="bg-card p-7">
              <div className="flex items-center justify-between">
                <p.icon className="w-6 h-6 text-primary" strokeWidth={1.6} />
                <span className="font-grotesk text-xs text-muted-foreground">{p.n}</span>
              </div>
              <h3 className="font-display font-semibold text-xl mt-5">{p.titulo}</h3>
              <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sectors */}
      <section className="border-y border-border/70 bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-muted-foreground mb-3">Matriz por actividad económica</p>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">
                Obligaciones según tu sector
              </h2>
            </div>
            <Button variant="outline" asChild className="font-grotesk tracking-wide">
              <Link to="/diagnostico">Encontrar las mías <ArrowRight className="ml-1.5 w-4 h-4" /></Link>
            </Button>
          </div>
          {/* Mobile: cards */}
          <div className="mt-8 grid gap-3 md:hidden">
            {SECTORES.filter((s) => s.id !== 'otro').map((s) => (
              <div key={s.id} className="border border-border rounded-lg bg-background p-4">
                <p className="font-semibold text-sm">{s.nombre}</p>
                <p className="font-grotesk text-xs text-muted-foreground mt-0.5">CIIU {s.ciiu}</p>
                <p className="text-[13px] text-muted-foreground mt-2 leading-relaxed border-l-2 border-secondary pl-2.5">{s.nota}</p>
              </div>
            ))}
          </div>
          {/* Desktop: table */}
          <div className="mt-8 overflow-x-auto scrollbar-thin-green hidden md:block">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b-2 border-foreground/80 text-left">
                  <th className="py-3 pr-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Actividad (CIIU)</th>
                  <th className="py-3 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Normas y obligaciones principales</th>
                </tr>
              </thead>
              <tbody>
                {SECTORES.filter((s) => s.id !== 'otro').map((s) => (
                  <tr key={s.id} className="border-b border-border/70 align-top hover:bg-muted/50 transition-colors">
                    <td className="py-3.5 pr-4 whitespace-nowrap">
                      <span className="font-semibold">{s.nombre}</span>
                      <span className="block font-grotesk text-xs text-muted-foreground mt-0.5">{s.ciiu}</span>
                    </td>
                    <td className="py-3.5 text-muted-foreground leading-relaxed">{s.nota}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24 text-center">
        <h2 className="font-display font-semibold text-3xl md:text-5xl tracking-tight mx-auto max-w-2xl leading-tight">
          Tu plan de cumplimiento ambiental empieza con 5 preguntas
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Gratis, sin registro y con seguimiento guardado en tu navegador. Actualízalo cuando cambien tus procesos o la norma.
        </p>
        <Button size="lg" asChild className="mt-8 font-grotesk tracking-wide">
          <Link to="/diagnostico">Comenzar diagnóstico <ArrowRight className="ml-1.5 w-4 h-4" /></Link>
        </Button>
      </section>
    </div>
  )
}

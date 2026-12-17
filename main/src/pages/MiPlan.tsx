import { useMemo } from 'react'
import { Link } from 'react-router'
import { Printer, ArrowRight, TreePine, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { SECTORES, buildObligations, FRECUENCIAS, CHECKLIST_ANUAL } from '@/data/catalog'
import type { ObligationStatus } from '@/data/model'
import { useProfile, useObligationStatus, useChecklistStatus } from '@/lib/store'

const ESTADOS: { value: ObligationStatus; label: string; badge: string }[] = [
  { value: 'pendiente', label: 'Pendiente', badge: 'bg-warning/15 text-[#8a5a00] border-warning/40' },
  { value: 'en-tramite', label: 'En trámite', badge: 'bg-secondary/30 text-[#09352e] border-secondary' },
  { value: 'cumplido', label: 'Cumplido', badge: 'bg-primary/10 text-primary border-primary/40' },
]

export default function MiPlan() {
  const [profile] = useProfile()
  const [status, setStatus] = useObligationStatus()
  const [checklist, setChecklist] = useChecklistStatus()

  const obligations = useMemo(
    () => (profile ? buildObligations(profile) : []),
    [profile],
  )

  const grupos = useMemo(() => {
    const map = new Map<string, typeof obligations>()
    for (const o of obligations) {
      const list = map.get(o.tema) ?? []
      list.push(o)
      map.set(o.tema, list)
    }
    return [...map.entries()]
  }, [obligations])

  const cumplidas = obligations.filter((o) => status[o.id] === 'cumplido').length
  const pct = obligations.length ? Math.round((cumplidas / obligations.length) * 100) : 0
  const arboles = profile && (profile.size === 'mediana' || profile.size === 'grande')
    ? Math.max(0, profile.empleadosActivos) * 2
    : 0
  const chkDone = CHECKLIST_ANUAL.filter((c) => checklist[c.id]).length

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-display font-semibold text-3xl tracking-tight">Aún no tienes un plan de cumplimiento</h1>
        <p className="mt-3 text-muted-foreground">Haz el diagnóstico de 4 pasos y genera aquí tu matriz de obligaciones con seguimiento.</p>
        <Button size="lg" asChild className="mt-8 font-grotesk tracking-wide">
          <Link to="/diagnostico">Hacer diagnóstico <ArrowRight className="ml-1.5 w-4 h-4" /></Link>
        </Button>
      </div>
    )
  }

  const sector = SECTORES.find((s) => s.id === profile.sectorId)

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-muted-foreground">Mi plan de cumplimiento</p>
          <h1 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mt-2">{profile.nombre}</h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            {sector?.nombre}{profile.ciiu ? ` · CIIU ${profile.ciiu}` : ''} · {profile.municipio} ·{' '}
            {{ micro: 'Microempresa', pequena: 'Pequeña', mediana: 'Mediana', grande: 'Grande' }[profile.size]}
          </p>
        </div>
        <Button variant="outline" onClick={() => window.print()} className="font-grotesk tracking-wide">
          <Printer className="mr-1.5 w-4 h-4" /> Imprimir plan
        </Button>
      </div>

      {/* Progress */}
      <div className="mt-8 bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="font-grotesk text-xs tracking-[0.18em] uppercase text-muted-foreground">Avance del cumplimiento</p>
            <p className="font-display text-2xl font-semibold mt-1">
              {cumplidas} de {obligations.length} obligaciones cumplidas
            </p>
          </div>
          <span className="font-grotesk text-3xl text-primary">{pct}%</span>
        </div>
        <Progress value={pct} className="mt-4 h-2" />
      </div>

      {/* Ley del Árbol */}
      {arboles > 0 && (
        <div className="mt-6 rounded-xl border border-secondary bg-secondary/15 p-6 flex flex-wrap items-center gap-5">
          <TreePine className="w-10 h-10 text-primary shrink-0" strokeWidth={1.5} />
          <div className="flex-1 min-w-[220px]">
            <p className="font-display font-semibold text-lg">Ley del Árbol: te corresponden {arboles} árboles este año</p>
            <p className="text-sm text-muted-foreground mt-1">
              {profile.empleadosActivos} empleados × 2 = {arboles}. Deben ser especies nativas, de viveros registrados ante el ICA,
              sembrados en las Áreas de Vida del municipio, con mantenimiento por 2 años a tu cargo.
            </p>
          </div>
          <Badge className="bg-primary text-primary-foreground font-grotesk">Res. 1491 de 2025</Badge>
        </div>
      )}

      {/* Obligations matrix */}
      <div className="mt-10 space-y-8">
        {grupos.map(([tema, obs]) => (
          <section key={tema} aria-label={tema}>
            <h2 className="font-grotesk text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-primary inline-block" /> {tema}
            </h2>
            <div className="border border-border rounded-xl overflow-hidden divide-y divide-border bg-card">
              {obs.map((o) => {
                const st = status[o.id] ?? 'pendiente'
                return (
                  <div key={o.id} className="p-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold leading-snug">{o.titulo}</p>
                        {o.prioridad === 'alta' && (
                          <Badge variant="outline" className="text-[10px] font-grotesk border-destructive/40 text-destructive">Prioridad alta</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{o.detalle}</p>
                      <p className="font-grotesk text-xs text-muted-foreground/80 mt-2">
                        {o.fuente} · Frecuencia: {FRECUENCIAS[o.frecuencia]}
                      </p>
                    </div>
                    <div className="flex md:justify-end">
                      <Select
                        value={st}
                        onValueChange={(v) => setStatus({ ...status, [o.id]: v as ObligationStatus })}
                        aria-label={`Estado: ${o.titulo}`}
                      >
                        <SelectTrigger className={`w-[150px] font-grotesk text-xs border ${ESTADOS.find((e) => e.value === st)?.badge}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ESTADOS.map((e) => (
                            <SelectItem key={e.value} value={e.value} className="font-grotesk text-xs">{e.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Annual checklist */}
      <section className="mt-12" aria-label="Lista de verificación anual">
        <h2 className="font-grotesk text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3 flex items-center gap-2">
          <span className="w-6 h-px bg-primary inline-block" /> Lista de verificación anual · {chkDone}/{CHECKLIST_ANUAL.length}
        </h2>
        <div className="border border-border rounded-xl overflow-hidden divide-y divide-border bg-card">
          {CHECKLIST_ANUAL.map((c) => (
            <label key={c.id} className="flex items-start gap-3.5 p-4 cursor-pointer hover:bg-muted/40 transition-colors">
              <Checkbox
                checked={!!checklist[c.id]}
                onCheckedChange={(v) => setChecklist({ ...checklist, [c.id]: v === true })}
                className="mt-0.5"
              />
              <span className="flex-1">
                <span className={`block text-sm leading-snug ${checklist[c.id] ? 'line-through text-muted-foreground' : ''}`}>
                  {c.tarea}
                </span>
                <span className="font-grotesk text-xs text-muted-foreground mt-0.5 block">
                  {c.frecuencia}{c.normaRef ? ` · ${c.normaRef}` : ''}
                </span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <div className="mt-10 rounded-lg bg-muted border border-border p-4 flex items-start gap-3 text-sm text-muted-foreground">
        <Info className="w-4 h-4 mt-0.5 shrink-0" />
        <p>
          Este plan es orientativo y se basa en la guía normativa de residuos del Valle de Aburrá (corte: diciembre de 2026).
          Confirma siempre la versión vigente de cada norma en el gestor normativo oficial y consulta al AMVA para requisitos
          específicos de tu caso.
        </p>
      </div>
    </div>
  )
}

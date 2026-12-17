import { useMemo, useState } from 'react'
import { ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { NORMS } from '@/data/norms'

const AMBITOS = ['TODOS', 'NACIONAL', 'METROPOLITANO', 'MUNICIPAL'] as const

export default function Normatividad() {
  const [buscar, setBuscar] = useState('')
  const [ambito, setAmbito] = useState<(typeof AMBITOS)[number]>('TODOS')

  const temas = useMemo(() => ['TODOS', ...Array.from(new Set(NORMS.map((n) => n.tema))).sort()], [])
  const [tema, setTema] = useState('TODOS')

  const filtradas = useMemo(() => {
    const q = buscar.trim().toLowerCase()
    return NORMS.filter((n) => {
      if (ambito !== 'TODOS' && n.ambito !== ambito) return false
      if (tema !== 'TODOS' && n.tema !== tema) return false
      if (q) {
        const hay = `${n.tipo} ${n.numero} ${n.anio} ${n.descripcion} ${n.tema} ${n.entidad}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [buscar, ambito, tema])

  const verificadas = NORMS.filter((n) => n.verificada).length

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-muted-foreground">Base normativa</p>
      <h1 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mt-2">
        Normatividad ambiental en residuos
      </h1>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
        Marco legal vigente para empresas del Valle de Aburrá, compilado en la guía de Raíz Verde con corte a diciembre de 2026.
        {' '}{verificadas} de {NORMS.length} normas verificadas en fuente oficial.
      </p>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Input
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          placeholder="Buscar por norma, tema o entidad…"
          className="max-w-xs"
          aria-label="Buscar norma"
        />
        <Select value={ambito} onValueChange={(v) => setAmbito(v as typeof ambito)}>
          <SelectTrigger className="w-[170px]" aria-label="Filtrar por ámbito"><SelectValue /></SelectTrigger>
          <SelectContent>
            {AMBITOS.map((a) => (
              <SelectItem key={a} value={a} className="font-grotesk text-xs">{a === 'TODOS' ? 'Todos los ámbitos' : a.charAt(0) + a.slice(1).toLowerCase()}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={tema} onValueChange={setTema}>
          <SelectTrigger className="w-[210px]" aria-label="Filtrar por tema"><SelectValue /></SelectTrigger>
          <SelectContent>
            {temas.map((t) => (
              <SelectItem key={t} value={t} className="font-grotesk text-xs">{t === 'TODOS' ? 'Todos los temas' : t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="ml-auto self-center font-grotesk text-xs text-muted-foreground">
          {filtradas.length} resultado{filtradas.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto scrollbar-thin-green border border-border rounded-xl bg-card">
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="border-b-2 border-foreground/80 text-left bg-muted/60">
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Norma</th>
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Entidad</th>
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Tema</th>
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Ámbito</th>
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Estado</th>
              <th className="py-3 px-4 font-grotesk text-xs tracking-[0.14em] uppercase text-muted-foreground">Fuente</th>
            </tr>
          </thead>
          <tbody>
            {filtradas.map((n) => (
              <tr key={n.id} className="border-b border-border/60 align-top last:border-0 hover:bg-muted/40 transition-colors">
                <td className="py-3.5 px-4">
                  <span className="font-semibold whitespace-nowrap">
                    {n.tipo} {n.numero} de {n.anio}
                  </span>
                  <span className="block text-muted-foreground text-[13px] mt-1 leading-snug max-w-[340px]">
                    {n.descripcion}
                  </span>
                  {n.implica && (
                    <span className="block text-[12px] text-foreground/70 mt-1.5 leading-snug max-w-[340px] border-l-2 border-secondary pl-2.5">
                      {n.implica}
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-muted-foreground">{n.entidad}</td>
                <td className="py-3.5 px-4 whitespace-nowrap text-muted-foreground">{n.tema}</td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <Badge variant="outline" className="font-grotesk text-[10px]">{n.ambito}</Badge>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  {n.verificada ? (
                    <Badge className="bg-primary/10 text-primary border-primary/40 font-grotesk text-[10px] gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verificada
                    </Badge>
                  ) : (
                    <Badge className="bg-warning/15 text-[#8a5a00] border-warning/40 font-grotesk text-[10px] gap-1">
                      <AlertCircle className="w-3 h-3" /> Por validar
                    </Badge>
                  )}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  {n.url ? (
                    <a
                      href={n.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary text-xs font-grotesk hover:underline"
                    >
                      Ver texto oficial <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground font-grotesk">Sin enlace</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtradas.length === 0 && (
          <p className="p-10 text-center text-sm text-muted-foreground">Ninguna norma coincide con los filtros.</p>
        )}
      </div>

      <div className="mt-6 rounded-lg bg-muted border border-border p-4 text-sm text-muted-foreground flex items-start gap-3">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
        <p>
          Las normas marcadas como <strong>Por validar</strong> se incluyen como referencia: confirma su texto y vigencia en el
          gestor normativo oficial antes de usarlas. Las normas cambian con frecuencia.
        </p>
      </div>
    </div>
  )
}

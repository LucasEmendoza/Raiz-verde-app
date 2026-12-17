import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ExternalLink, ShieldCheck, ArrowRight, Send, CheckCircle2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { GESTORES } from '@/data/gestores'
import type { GestorCategoria } from '@/data/gestores'
import { useProfile, useCotizaciones } from '@/lib/store'
import type { CotizacionRequest } from '@/lib/store'

export default function Gestores() {
  const [profile] = useProfile()
  const [cotizaciones, setCotizaciones] = useCotizaciones()
  const [activo, setActivo] = useState<GestorCategoria | null>(null)
  const [contacto, setContacto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviado, setEnviado] = useState(false)

  const relevantes = useMemo(() => {
    if (!profile) return GESTORES
    const tipos = new Set(profile.wasteTypes)
    return GESTORES.filter((g) => g.residuos.some((r) => tipos.has(r)))
  }, [profile])

  const pendientes = GESTORES.filter((g) => !relevantes.includes(g))

  function enviar() {
    if (!activo || contacto.trim().length < 3) return
    const req: CotizacionRequest = {
      id: `${Date.now()}`,
      gestorId: activo.id,
      empresa: profile?.nombre ?? '',
      contacto: contacto.trim(),
      mensaje: mensaje.trim(),
      fecha: new Date().toISOString(),
    }
    setCotizaciones([...cotizaciones, req])
    setEnviado(true)
  }

  function cerrar() {
    setActivo(null)
    setEnviado(false)
    setContacto('')
    setMensaje('')
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-muted-foreground">Red de gestores</p>
      <h1 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mt-2">
        Gestores ambientales para tus residuos
      </h1>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
        {profile
          ? `Según tu diagnóstico (${profile.nombre}), estas son las categorías de gestores que necesitas. `
          : 'Haz el diagnóstico para ver los gestores que necesitas según tus residuos. '}
        Exige siempre la licencia ambiental vigente y conserva los certificados de cada entrega.
      </p>

      {profile && (
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Tu plan genera</span>
          <Badge className="bg-primary/10 text-primary border-primary/40 font-grotesk">{relevantes.length} categorías relevantes</Badge>
          <Link to="/diagnostico" className="text-primary text-xs font-grotesk hover:underline inline-flex items-center gap-1">
            Ajustar diagnóstico <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {[...relevantes, ...pendientes].map((g) => {
          const relevante = relevantes.includes(g)
          return (
            <article key={g.id} className={`bg-card border border-border rounded-xl p-7 ${relevante ? '' : 'opacity-70'}`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display font-semibold text-xl leading-snug">{g.nombre}</h2>
                {relevante && <Badge className="bg-primary text-primary-foreground font-grotesk text-[10px] shrink-0">Te aplica</Badge>}
              </div>
              <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">{g.descripcion}</p>
              <div className="mt-4 rounded-lg bg-muted border border-border p-3.5 text-[13px] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="leading-relaxed"><span className="font-semibold">Qué exigir:</span> {g.requisitoClave}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  size="sm"
                  variant={relevante ? 'default' : 'outline'}
                  onClick={() => setActivo(g)}
                  className="font-grotesk tracking-wide"
                >
                  Solicitar cotización
                </Button>
                <a
                  href={g.urlVerificacion}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-grotesk text-muted-foreground hover:text-primary transition-colors"
                >
                  {g.dondeVerificar} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-6 rounded-lg bg-muted border border-border p-4 text-sm text-muted-foreground">
        <p>
          <strong>Nota del MVP:</strong> las solicitudes de cotización quedan registradas en este navegador
          {cotizaciones.length > 0 ? ` (${cotizaciones.length} enviada${cotizaciones.length !== 1 ? 's' : ''})` : ''}. En la versión
          completa, la red de gestores será verificada por Raíz Verde y las solicitudes se enviarán directamente a cada gestor.
        </p>
      </div>

      <Dialog open={!!activo} onOpenChange={(open) => !open && cerrar()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Solicitar cotización</DialogTitle>
            <DialogDescription>{activo?.nombre}</DialogDescription>
          </DialogHeader>
          {enviado ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-primary mx-auto" strokeWidth={1.5} />
              <p className="font-semibold">Solicitud registrada</p>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Quedó guardada en tu navegador. Cuando la red de gestores verificada esté activa, se enviará automáticamente.
              </p>
              <Button variant="outline" onClick={cerrar} className="font-grotesk">Cerrar</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {profile && (
                <p className="text-sm text-muted-foreground">
                  Empresa: <span className="font-semibold text-foreground">{profile.nombre}</span>
                </p>
              )}
              <div className="space-y-2">
                <Label htmlFor="cot-contacto">Correo o teléfono de contacto *</Label>
                <Input id="cot-contacto" value={contacto} onChange={(e) => setContacto(e.target.value)} placeholder="nombre@empresa.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cot-msg">¿Qué residuos necesitas gestionar y con qué frecuencia?</Label>
                <Input id="cot-msg" value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Ej.: 80 kg/mes de aceites usados y estopas" />
              </div>
              <Button onClick={enviar} disabled={contacto.trim().length < 3} className="w-full font-grotesk tracking-wide">
                <Send className="mr-1.5 w-4 h-4" /> Registrar solicitud
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

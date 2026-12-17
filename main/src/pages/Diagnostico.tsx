import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, ArrowRight, Check, Building2, Recycle, Users, FileCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SECTORES, MUNICIPIOS, TIPOS_RESIDUO } from '@/data/catalog'
import type { CompanyProfile, CompanySize, WasteType } from '@/data/model'
import { useProfile, useObligationStatus, useChecklistStatus } from '@/lib/store'

const SIZE_LABEL: Record<CompanySize, string> = {
  micro: 'Microempresa',
  pequena: 'Pequeña empresa',
  mediana: 'Mediana empresa',
  grande: 'Gran empresa',
}

const STEPS = [
  { n: 1, label: 'La empresa', icon: Building2 },
  { n: 2, label: 'Actividad', icon: Recycle },
  { n: 3, label: 'Tamaño y equipo', icon: Users },
  { n: 4, label: 'Residuos', icon: FileCheck },
]

export default function Diagnostico() {
  const navigate = useNavigate()
  const [profile, setProfile] = useProfile()
  const [, setStatus] = useObligationStatus()
  const [, setChecklist] = useChecklistStatus()

  const [step, setStep] = useState(0)
  const [nombre, setNombre] = useState(profile?.nombre ?? '')
  const [nit, setNit] = useState(profile?.nit ?? '')
  const [municipio, setMunicipio] = useState(profile?.municipio ?? '')
  const [sectorId, setSectorId] = useState(profile?.sectorId ?? '')
  const [size, setSize] = useState<CompanySize | ''>(profile?.size ?? '')
  const [empleados, setEmpleados] = useState(profile ? String(profile.empleadosActivos || profile.empleados) : '')
  const [wasteTypes, setWasteTypes] = useState<WasteType[]>(profile?.wasteTypes ?? [])
  const [respel10kg, setRespel10kg] = useState(profile?.generaRespel10kg ?? false)
  const [granRcd, setGranRcd] = useState(profile?.esGranGeneradorRcd ?? false)
  const [touchedSector, setTouchedSector] = useState(false)

  const sector = SECTORES.find((s) => s.id === sectorId)
  const sectorNota = sector && sector.id !== 'otro' ? sector.nota : null

  const canNext = useMemo(() => {
    if (step === 0) return nombre.trim().length > 1 && municipio !== ''
    if (step === 1) return sectorId !== ''
    if (step === 2) return size !== '' && Number(empleados) >= 0 && empleados !== ''
    return true
  }, [step, nombre, municipio, sectorId, size, empleados])

  function pickSector(id: string) {
    setSectorId(id)
    setTouchedSector(true)
    const s = SECTORES.find((x) => x.id === id)
    if (s) setWasteTypes(s.wasteDefaults)
  }

  function toggleWaste(id: WasteType) {
    setWasteTypes((prev) => (prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]))
  }

  function finish() {
    const p: CompanyProfile = {
      nombre: nombre.trim(),
      nit: nit.trim(),
      sectorId,
      ciiu: sector?.ciiu ?? '',
      size: size as CompanySize,
      municipio,
      empleados: Number(empleados) || 0,
      empleadosActivos: Number(empleados) || 0,
      wasteTypes,
      generaRespel10kg: respel10kg,
      esGranGeneradorRcd: granRcd,
    }
    setProfile(p)
    setStatus({})
    setChecklist({})
    navigate('/mi-plan')
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:py-14">
      <p className="font-grotesk text-xs tracking-[0.22em] uppercase text-muted-foreground">Diagnóstico normativo</p>
      <h1 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mt-2">
        Construye tu matriz de obligaciones
      </h1>

      {/* Stepper */}
      <ol className="mt-8 flex items-center gap-0" aria-label="Progreso del diagnóstico">
        {STEPS.map((s, i) => (
          <li key={s.n} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              className={`flex items-center gap-2.5 rounded-md px-1 py-1 ${i < step ? 'cursor-pointer' : 'cursor-default'}`}
              aria-current={i === step ? 'step' : undefined}
            >
              <span
                className={`flex items-center justify-center w-8 h-8 rounded-full border font-grotesk text-xs ${
                  i < step
                    ? 'bg-primary border-primary text-primary-foreground'
                    : i === step
                      ? 'border-primary text-primary'
                      : 'border-border text-muted-foreground'
                }`}
              >
                {i < step ? <Check className="w-4 h-4" /> : s.n}
              </span>
              <span className={`hidden sm:block text-sm font-medium ${i === step ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s.label}
              </span>
            </button>
            {i < STEPS.length - 1 && <span className="flex-1 h-px bg-border mx-2" />}
          </li>
        ))}
      </ol>

      <div className="mt-8 bg-card border border-border rounded-xl p-6 md:p-8">
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="font-display font-semibold text-xl">Datos de la empresa</h2>
            <div className="space-y-2">
              <Label htmlFor="nombre">Razón social o nombre comercial *</Label>
              <Input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej.: Taller La 65" autoFocus />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nit">NIT (opcional)</Label>
              <Input id="nit" value={nit} onChange={(e) => setNit(e.target.value)} placeholder="900.123.456-7" inputMode="numeric" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="municipio">Municipio del Valle de Aburrá *</Label>
              <Select value={municipio} onValueChange={setMunicipio}>
                <SelectTrigger id="municipio"><SelectValue placeholder="Selecciona el municipio" /></SelectTrigger>
                <SelectContent>
                  {MUNICIPIOS.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display font-semibold text-xl">Actividad económica</h2>
              <p className="text-sm text-muted-foreground mt-1">Según tu código CIIU. La selección precarga los residuos típicos de tu sector (podrás ajustarlos en el siguiente paso).</p>
            </div>
            <RadioGroup value={sectorId} onValueChange={pickSector}>
              <div className="grid sm:grid-cols-2 gap-3">
                {SECTORES.map((s) => (
                  <label
                    key={s.id}
                    className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      sectorId === s.id ? 'border-primary bg-accent' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value={s.id} className="mt-0.5" />
                    <span>
                      <span className="block text-sm font-semibold leading-snug">{s.nombre}</span>
                      <span className="block font-grotesk text-xs text-muted-foreground mt-1">CIIU {s.ciiu || 'varios'}</span>
                    </span>
                  </label>
                ))}
              </div>
            </RadioGroup>
            {touchedSector && sectorNota && (
              <div className="rounded-lg bg-muted border border-border p-4 text-sm text-muted-foreground">
                <span className="font-grotesk text-xs tracking-wider uppercase block mb-1 text-foreground">Obligaciones típicas de este sector</span>
                {sectorNota}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-display font-semibold text-xl">Tamaño y equipo</h2>
            <div className="space-y-3">
              <Label>Tamaño de la empresa *</Label>
              <RadioGroup value={size} onValueChange={(v) => setSize(v as CompanySize)}>
                <div className="grid sm:grid-cols-2 gap-3">
                  {(Object.keys(SIZE_LABEL) as CompanySize[]).map((k) => (
                    <label
                      key={k}
                      className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                        size === k ? 'border-primary bg-accent' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={k} />
                      <span className="text-sm font-medium">{SIZE_LABEL[k]}</span>
                    </label>
                  ))}
                </div>
              </RadioGroup>
              {(size === 'mediana' || size === 'grande') && (
                <p className="text-sm text-primary flex items-start gap-2">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  Como mediana o gran empresa, la Ley 2173 de 2021 (Ley del Árbol) te exige sembrar mínimo 2 árboles por empleado cada año.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="empleados">Empleados con contrato laboral activo (al 31 de diciembre del año anterior) *</Label>
              <Input id="empleados" value={empleados} onChange={(e) => setEmpleados(e.target.value.replace(/[^0-9]/g, ''))} inputMode="numeric" placeholder="Ej.: 12" />
              <p className="text-xs text-muted-foreground">Se usa para calcular tu obligación de siembra y dimensionar el plan.</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-semibold text-xl">¿Qué residuos genera tu empresa?</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {wasteTypes.length} seleccionado{wasteTypes.length !== 1 ? 's' : ''} — cada uno activa obligaciones específicas en tu matriz.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {TIPOS_RESIDUO.map((t) => (
                <label
                  key={t.id}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
                    wasteTypes.includes(t.id) ? 'border-primary bg-accent' : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Checkbox
                    checked={wasteTypes.includes(t.id)}
                    onCheckedChange={() => toggleWaste(t.id)}
                    className="mt-0.5"
                  />
                  <span>
                    <span className="block text-sm font-medium leading-snug">{t.label}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">{t.hint}</span>
                  </span>
                </label>
              ))}
            </div>
            {wasteTypes.includes('respel') && (
              <label className="flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/10 p-4 cursor-pointer">
                <Checkbox id="respel10" checked={respel10kg} onCheckedChange={(c) => setRespel10kg(c === true)} className="mt-0.5" />
                <span className="text-sm">
                  <span className="font-semibold block">Genero 10 kg o más al mes de residuos peligrosos</span>
                  <span className="text-muted-foreground">Con este umbral estás obligado a registrarte y reportar anualmente ante el IDEAM (Decreto 1076/2015).</span>
                </span>
              </label>
            )}
            {wasteTypes.includes('rcd') && (
              <label className="flex items-start gap-3 rounded-lg border border-border bg-muted p-4 cursor-pointer">
                <Checkbox id="granrcd" checked={granRcd} onCheckedChange={(c) => setGranRcd(c === true)} className="mt-0.5" />
                <span className="text-sm">
                  <span className="font-semibold block">Soy gran generador de RCD</span>
                  <span className="text-muted-foreground">Requiero licencia de construcción u ocupación del espacio público (Programa de Manejo Ambiental + reportes trimestrales, Res. 1257/2021).</span>
                </span>
              </label>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          <ArrowLeft className="mr-1.5 w-4 h-4" /> Atrás
        </Button>
        {step < 3 ? (
          <Button onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext} className="font-grotesk tracking-wide">
            Siguiente <ArrowRight className="ml-1.5 w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={finish} className="font-grotesk tracking-wide">
            Generar mi matriz <Check className="ml-1.5 w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  )
}

import { Link, NavLink, useNavigate } from 'react-router'
import { Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/lib/store'

const NAV = [
  { to: '/diagnostico', label: 'Diagnóstico' },
  { to: '/mi-plan', label: 'Mi plan' },
  { to: '/normatividad', label: 'Normatividad' },
  { to: '/gestores', label: 'Gestores' },
]

export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Raíz Verde Empresas — inicio">
      <span className={`flex items-center justify-center w-9 h-9 rounded-full ${dark ? 'bg-foreground/10' : 'bg-[#09352e]'}`}>
        <Leaf className="w-4.5 h-4.5 text-[#85C093]" strokeWidth={1.8} />
      </span>
      <span className={`font-display font-semibold text-lg leading-none ${dark ? 'text-[#09352e]' : ''}`}>
        Raíz Verde
        <span className={`block font-grotesk text-[10px] tracking-[0.22em] uppercase mt-1 ${dark ? 'text-[#09352e]/70' : 'text-muted-foreground'}`}>
          Empresas · Valle de Aburrá
        </span>
      </span>
    </Link>
  )
}

export function Header() {
  const [profile] = useProfile()
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border/70">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
        <Brand />
        <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'text-primary bg-accent' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {profile && (
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-muted-foreground font-grotesk">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {profile.nombre || 'Mi empresa'}
            </span>
          )}
          <Button size="sm" onClick={() => navigate('/diagnostico')} className="font-grotesk tracking-wide">
            {profile ? 'Actualizar diagnóstico' : 'Hacer diagnóstico'}
          </Button>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-card mt-20">
      <div className="mx-auto max-w-6xl px-5 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <Brand />
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
            Plataforma de cumplimiento ambiental para empresas del Valle de Aburrá. Diagnóstico normativo, plan de acción y conexión con gestores verificados.
          </p>
        </div>
        <div>
          <h3 className="font-grotesk text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3">Plataforma</h3>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-foreground/80 hover:text-primary transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-grotesk text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3">Autoridades ambientales</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="text-foreground/80 hover:text-primary transition-colors" href="https://www.metropol.gov.co/" target="_blank" rel="noreferrer">AMVA — Área Metropolitana del Valle de Aburrá</a></li>
            <li><a className="text-foreground/80 hover:text-primary transition-colors" href="https://www.minambiente.gov.co/" target="_blank" rel="noreferrer">Ministerio de Ambiente y Desarrollo Sostenible</a></li>
            <li><a className="text-foreground/80 hover:text-primary transition-colors" href="https://www.ideam.gov.co/" target="_blank" rel="noreferrer">IDEAM</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto max-w-6xl px-5 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 Raíz Verde · Ecosistema de sostenibilidad para Medellín</span>
          <span className="font-grotesk">Información orientativa — no sustituye asesoría jurídica ambiental</span>
        </div>
      </div>
    </footer>
  )
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-100dvh flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

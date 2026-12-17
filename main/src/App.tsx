import { HashRouter, Routes, Route } from 'react-router'
import { PageShell } from '@/components/Layout'
import Home from '@/pages/Home'
import Diagnostico from '@/pages/Diagnostico'
import MiPlan from '@/pages/MiPlan'
import Normatividad from '@/pages/Normatividad'
import Gestores from '@/pages/Gestores'

export default function App() {
  return (
    <HashRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diagnostico" element={<Diagnostico />} />
          <Route path="/mi-plan" element={<MiPlan />} />
          <Route path="/normatividad" element={<Normatividad />} />
          <Route path="/gestores" element={<Gestores />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </PageShell>
    </HashRouter>
  )
}

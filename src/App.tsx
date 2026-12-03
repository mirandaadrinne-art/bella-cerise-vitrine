import { useState } from 'react'
import Cortina from './componentes/Cortina'
import Vitrine from './componentes/Vitrine'
import { SacolaProvider, useSacola } from './sacola/SacolaContext'

function Pagina() {
  const sacola = useSacola()
  const [escolhas, setEscolhas] = useState<Record<string, string>>({})
  return (
    <>
      <div className="halo" aria-hidden="true" />
      <header className="cabecalho">
        <h1 className="marca">Bella Cerise</h1>
        <span className="filete" aria-hidden="true" />
      </header>
      <main>
        <Vitrine
          escolhas={escolhas}
          onEscolher={(p, t) => setEscolhas((e) => ({ ...e, [p.id]: t }))}
          onAdicionar={(p) => sacola.adicionar(p.id, escolhas[p.id])}
        />
      </main>
    </>
  )
}

export default function App() {
  return (
    <SacolaProvider>
      <Cortina />
      <Pagina />
    </SacolaProvider>
  )
}

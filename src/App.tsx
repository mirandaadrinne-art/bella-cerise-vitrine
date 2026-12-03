import { useEffect, useRef, useState } from 'react'
import BarraSacola from './componentes/BarraSacola'
import Aviso from './componentes/Aviso'
import Cortina from './componentes/Cortina'
import JanelaPeca from './componentes/JanelaPeca'
import Sacola from './componentes/Sacola'
import Secoes from './componentes/Secoes'
import Vitrine, { type VitrineRef } from './componentes/Vitrine'
import type { Peca } from './dados/pecas'
import { SacolaProvider, useSacola } from './sacola/SacolaContext'

function Pagina({ onReverCortina }: { onReverCortina: () => void }) {
  const sacola = useSacola()
  const vitrine = useRef<VitrineRef>(null)
  const [escolhas, setEscolhas] = useState<Record<string, string>>({})
  const [sacolaAberta, setSacolaAberta] = useState(false)
  const [janela, setJanela] = useState<Peca | null>(null)
  const [aviso, setAviso] = useState('')
  const temporizador = useRef(0)

  const escolher = (p: Peca, t: string) => setEscolhas((e) => ({ ...e, [p.id]: t }))

  const adicionar = (p: Peca) => {
    const tamanho = escolhas[p.id]
    if (!tamanho) return
    sacola.adicionar(p.id, tamanho)
    setAviso(`${p.nome} (${tamanho}) adicionada ✓`)
    clearTimeout(temporizador.current)
    temporizador.current = window.setTimeout(() => setAviso(''), 3500)
  }

  // Seções aparecem suavemente ao rolar (CSS desliga com "reduzir movimento").
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visivel')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.revelar').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div className="halo" aria-hidden="true" />
      <header className="cabecalho">
        <h1 className="marca">Bella Cerise</h1>
        <span className="filete" aria-hidden="true" />
      </header>
      <main>
        <Vitrine ref={vitrine} escolhas={escolhas} onEscolher={escolher} onAdicionar={adicionar} />
        <Secoes
          onVer={(i) => {
            document.querySelector('.trilho')?.scrollIntoView({ block: 'center' })
            vitrine.current?.irPara(i)
          }}
          onAdicionar={setJanela}
          onReverCortina={onReverCortina}
        />
      </main>
      <BarraSacola onAbrir={() => setSacolaAberta(true)} />
      <Aviso
        texto={aviso || ' '}
        visivel={aviso !== ''}
        onVerSacola={() => {
          setAviso('')
          setSacolaAberta(true)
        }}
      />
      <Sacola aberta={sacolaAberta} onFechar={() => setSacolaAberta(false)} />
      <JanelaPeca
        peca={janela}
        escolha={janela ? escolhas[janela.id] : undefined}
        onEscolher={escolher}
        onAdicionar={adicionar}
        onFechar={() => setJanela(null)}
      />
    </>
  )
}

export default function App() {
  const [cortina, setCortina] = useState(0)
  return (
    <SacolaProvider>
      <Cortina key={cortina} />
      <Pagina
        onReverCortina={() => {
          window.scrollTo({ top: 0 })
          setCortina((c) => c + 1)
        }}
      />
    </SacolaProvider>
  )
}

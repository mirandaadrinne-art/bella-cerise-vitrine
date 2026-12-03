import { useEffect, useState } from 'react'
import './Cortina.css'

type Estado = 'fechada' | 'abrindo' | 'sumiu'

// Cortina de seda que sobe sozinha, de baixo para cima, e deixa o logo à vista. Um toque abre na hora.
// Com "reduzir movimento" ela nem aparece.
export default function Cortina() {
  const reduzir = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [estado, setEstado] = useState<Estado>(reduzir ? 'sumiu' : 'fechada')

  useEffect(() => {
    if (estado === 'sumiu') return
    const espera = estado === 'fechada' ? 900 : 2800
    const t = setTimeout(() => setEstado(estado === 'fechada' ? 'abrindo' : 'sumiu'), espera)
    return () => clearTimeout(t)
  }, [estado])

  if (estado === 'sumiu') return null
  return (
    <div
      className={`cortina${estado === 'abrindo' ? ' cortina--aberta' : ''}`}
      aria-hidden="true"
      onClick={() => setEstado('abrindo')}
    >
      <i className="cortina__seda" />
      <div className="cortina__logo">
        <span className="cortina__monograma">BC</span>
        <h2>Bella Cerise</h2>
        <span className="cortina__fio" />
        <p>Moda feminina</p>
      </div>
    </div>
  )
}

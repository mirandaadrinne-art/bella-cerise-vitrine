import { useEffect, useState } from 'react'
import './Cortina.css'

type Estado = 'fechada' | 'abrindo' | 'sumiu'

// Cortina de seda que abre sozinha. Um toque abre na hora.
// Com "reduzir movimento" ela nem aparece.
export default function Cortina() {
  const reduzir = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [estado, setEstado] = useState<Estado>(reduzir ? 'sumiu' : 'fechada')

  useEffect(() => {
    if (estado === 'sumiu') return
    const espera = estado === 'fechada' ? 900 : 2200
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
      <i />
      <i />
      <h2>Bella Cerise</h2>
    </div>
  )
}

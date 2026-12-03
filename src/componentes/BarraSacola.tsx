import { moeda } from '../formatar'
import { useSacola } from '../sacola/SacolaContext'
import './BarraSacola.css'

export default function BarraSacola({ onAbrir }: { onAbrir: () => void }) {
  const { quantidade, total } = useSacola()
  return (
    <div className="barra">
      <button type="button" className="barra__abrir" aria-haspopup="dialog" onClick={onAbrir}>
        <span className="barra__icone" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 8h14l-1 12H6L5 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="barra__numero">{quantidade}</span>
        </span>
        <span>
          <b>Ver sacola</b>
          <span className="barra__texto">
            {quantidade === 0 ? 'Nenhuma peça' : `${quantidade} ${quantidade === 1 ? 'peça' : 'peças'} · toque para ver`}
          </span>
        </span>
      </button>
      <span className="barra__total">{moeda(total)}</span>
    </div>
  )
}

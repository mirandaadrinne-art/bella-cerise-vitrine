import { PECAS, type Peca } from '../dados/pecas'
import { moeda } from '../formatar'
import './Grade.css'

type Props = {
  onVer: (indice: number) => void
  onAdicionar: (peca: Peca) => void
}

export default function Grade({ onVer, onAdicionar }: Props) {
  return (
    <div className="grade">
      {PECAS.map((p, i) => (
        <div className="grade__item" key={p.id}>
          <button
            type="button"
            className="grade__ver"
            aria-label={`Ver ${p.nome} na vitrine`}
            onClick={() => onVer(i)}
          >
            <span className="grade__foto">
              <img src={p.foto} alt="" loading="lazy" />
            </span>
            <b>{p.nome}</b>
            <span className="grade__preco">{moeda(p.preco)}</span>
          </button>
          <button
            type="button"
            className="grade__adicionar"
            aria-label={`Adicionar ${p.nome} à sacola`}
            onClick={() => onAdicionar(p)}
          >
            Adicionar à sacola
          </button>
        </div>
      ))}
    </div>
  )
}

import './SeletorTamanho.css'

type Props = {
  tamanhos: string[]
  escolhido: string | undefined
  onEscolher: (tamanho: string) => void
  aviso?: boolean
}

// Grupo de bolinhas P, M, G, GG (ou "Único"). Usa radiogroup para leitores de tela.
export default function SeletorTamanho({ tamanhos, escolhido, onEscolher, aviso }: Props) {
  return (
    <div className={`tamanhos${aviso ? ' tamanhos--aviso' : ''}`} role="radiogroup" aria-label="Escolha o tamanho">
      {tamanhos.map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={escolhido === t}
          aria-label={`Tamanho ${t}`}
          onClick={() => onEscolher(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

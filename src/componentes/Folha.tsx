import { useEffect, useId, useRef, type ReactNode } from 'react'
import './Folha.css'

type Props = {
  aberta: boolean
  titulo: string
  onFechar: () => void
  children: ReactNode
}

// Painel que sobe de baixo. Usa o <dialog> do navegador: ele já prende o foco,
// fecha com Esc e deixa o resto da página inativa enquanto está aberto.
export default function Folha({ aberta, titulo, onFechar, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const idTitulo = useId()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberta && !d.open) d.showModal()
    if (!aberta && d.open) d.close()
  }, [aberta])

  return (
    <dialog
      ref={ref}
      className="folha"
      aria-labelledby={idTitulo}
      onClose={onFechar}
      onClick={(e) => {
        if (e.target === e.currentTarget) onFechar()
      }}
    >
      {aberta && (
        <div className="folha__conteudo">
          <button type="button" className="folha__fechar" aria-label="Fechar" onClick={onFechar}>
            ×
          </button>
          <h2 id={idTitulo} className="folha__titulo">
            {titulo}
          </h2>
          {children}
        </div>
      )}
    </dialog>
  )
}

import './Aviso.css'

type Props = { texto: string; visivel: boolean; onVerSacola: () => void }

// Aviso rápido depois de adicionar uma peça.
export default function Aviso({ texto, visivel, onVerSacola }: Props) {
  return (
    <div className={`aviso${visivel ? ' aviso--visivel' : ''}`} role="status">
      <span>{texto}</span>
      <button type="button" tabIndex={visivel ? 0 : -1} onClick={onVerSacola}>
        Ver sacola
      </button>
    </div>
  )
}

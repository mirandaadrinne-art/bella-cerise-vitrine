import { useState } from 'react'
import type { Peca } from '../dados/pecas'
import { moeda } from '../formatar'
import Folha from './Folha'
import SeletorTamanho from './SeletorTamanho'
import './JanelaPeca.css'

type Props = {
  peca: Peca | null
  escolha: string | undefined
  onEscolher: (peca: Peca, tamanho: string) => void
  onAdicionar: (peca: Peca) => void
  onFechar: () => void
}

// Janela aberta pelo "Adicionar à sacola" da grade: foto, preço, tamanho e confirmar.
export default function JanelaPeca({ peca, escolha, onEscolher, onAdicionar, onFechar }: Props) {
  const [erro, setErro] = useState(false)
  return (
    <Folha aberta={peca !== null} titulo={peca?.nome ?? ''} onFechar={onFechar}>
      {peca && (
        <>
          <div className="janela-peca__topo">
            <img src={peca.foto} alt="" />
            <p>{moeda(peca.preco)}</p>
          </div>
          <SeletorTamanho
            tamanhos={peca.tamanhos}
            escolhido={escolha}
            aviso={erro}
            onEscolher={(t) => {
              setErro(false)
              onEscolher(peca, t)
            }}
          />
          <p className={`janela-peca__dica${erro ? ' janela-peca__dica--erro' : ''}`} role="status">
            {erro ? 'Escolha um tamanho primeiro' : escolha ? `Tamanho ${escolha} escolhido` : 'Toque em um tamanho'}
          </p>
          <div className="janela-peca__acao">
            <button
              type="button"
              className={`botao-adicionar${escolha ? '' : ' botao-adicionar--apagado'}`}
              onClick={() => {
                if (!escolha) {
                  setErro(false)
                  requestAnimationFrame(() => setErro(true))
                  return
                }
                onAdicionar(peca)
                setErro(false)
                onFechar()
              }}
            >
              Adicionar à sacola
            </button>
          </div>
        </>
      )}
    </Folha>
  )
}

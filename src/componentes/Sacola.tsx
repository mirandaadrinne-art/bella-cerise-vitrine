import { useState } from 'react'
import { peca } from '../dados/pecas'
import { moeda } from '../formatar'
import { useSacola } from '../sacola/SacolaContext'
import Folha from './Folha'
import './Sacola.css'

const TEXTO_BOTAO =
  'A entrega é combinada com carinho! Você pode solicitar um Uber/99 para retirar seu pedido ou combinar a retirada diretamente conosco pelo WhatsApp.'

type Props = { aberta: boolean; onFechar: () => void }

export default function Sacola({ aberta, onFechar }: Props) {
  const { itens, total, mudarQuantidade, remover } = useSacola()
  const [mensagem, setMensagem] = useState('')

  return (
    <Folha aberta={aberta} titulo="Sua sacola" onFechar={onFechar}>
      {itens.length === 0 ? (
        <p className="sacola__vazia">Sua sacola está vazia. Escolha uma peça na vitrine.</p>
      ) : (
        <ul className="sacola__lista">
          {itens.map((i) => {
            const p = peca(i.pecaId)
            if (!p) return null
            return (
              <li className="sacola__item" key={`${i.pecaId}-${i.tamanho}`}>
                <img src={p.foto} alt="" />
                <div>
                  <b>{p.nome}</b>
                  <small>
                    Tamanho {i.tamanho} · {moeda(p.preco)}
                    {i.qtd > 1 ? ' cada' : ''}
                  </small>
                  <div className="sacola__qtd">
                    <button
                      type="button"
                      aria-label={`Diminuir ${p.nome}`}
                      onClick={() => mudarQuantidade(i.pecaId, i.tamanho, i.qtd - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{i.qtd}</span>
                    <button
                      type="button"
                      aria-label={`Aumentar ${p.nome}`}
                      onClick={() => mudarQuantidade(i.pecaId, i.tamanho, i.qtd + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="sacola__remover"
                      aria-label={`Remover ${p.nome}`}
                      onClick={() => remover(i.pecaId, i.tamanho)}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <div className="sacola__total">
        <span>Total</span>
        <span>{moeda(total)}</span>
      </div>
      <p className="sacola__aviso">
        Frete não incluso: entrega por Uber/99 chamado por você, ou retirada, combinada pelo WhatsApp. Preços e
        tamanhos são exemplos nesta demonstração.
      </p>
      <button
        type="button"
        className="botao-verde"
        aria-label={`Continuar para o pagamento. ${TEXTO_BOTAO}`}
        onClick={() =>
          setMensagem(
            itens.length ? 'Demonstração: o pagamento será construído na etapa 4.' : 'Adicione uma peça antes de continuar.',
          )
        }
      >
        {TEXTO_BOTAO}
      </button>
      <p className="sacola__mensagem" role="status">
        {mensagem}
      </p>
    </Folha>
  )
}

import type { ReactNode } from 'react'
import Grade from './Grade'
import type { Peca } from '../dados/pecas'
import './Secoes.css'

type Props = {
  onVer: (indice: number) => void
  onAdicionar: (peca: Peca) => void
  onReverCortina: () => void
}

function Secao({ rotulo, titulo, children, faixa }: { rotulo: string; titulo: string; children: ReactNode; faixa?: boolean }) {
  const miolo = (
    <section className="secao revelar">
      <span className="rotulo">{rotulo}</span>
      <h2 className="secao__titulo">{titulo}</h2>
      {children}
    </section>
  )
  return faixa ? <div className="faixa">{miolo}</div> : miolo
}

// Textos de exemplo da demonstração. Os textos finais vêm da dona da loja.
export default function Secoes({ onVer, onAdicionar, onReverCortina }: Props) {
  return (
    <>
      <Secao rotulo="Coleção" titulo="Todas as peças">
        <p className="secao__texto">Pronta entrega. Toque em uma peça para vê-la na vitrine.</p>
        <Grade onVer={onVer} onAdicionar={onAdicionar} />
      </Secao>

      <Secao rotulo="Passo a passo" titulo="Comprar é simples" faixa>
        <div className="passos">
          <div className="passo">
            <h3>Escolha</h3>
            <p>Deslize a vitrine, escolha a peça e o tamanho e coloque na sacola.</p>
          </div>
          <div className="passo">
            <h3>Pague</h3>
            <p>Pix sem acréscimo ou cartão em até 12x. O pagamento acontece em página segura.</p>
          </div>
          <div className="passo">
            <h3>Combine</h3>
            <p>Pagamento aprovado, você envia o pedido pelo WhatsApp e combina entrega ou retirada.</p>
          </div>
        </div>
      </Secao>

      <Secao rotulo="Pagamento e entrega" titulo="Tudo claro antes de pagar">
        <div className="duplo">
          <div className="caixa">
            <h3>Pagamento</h3>
            <ul>
              <li>Pix sem acréscimo</li>
              <li>Cartão em até 12x (taxa por conta da cliente)</li>
              <li>Confirmação automática do pagamento</li>
            </ul>
          </div>
          <div className="caixa">
            <h3>Entrega e retirada</h3>
            <ul>
              <li>Frete não incluso: por conta da cliente</li>
              <li>Entrega por Uber/99 chamado por você, ou retirada</li>
              <li>Retirada em até 7 dias; aos 15 dias o pedido é cancelado e reembolsado</li>
            </ul>
          </div>
        </div>
      </Secao>

      <Secao rotulo="A marca" titulo="Elegância que cabe no dia a dia" faixa>
        <p className="secao__texto">
          A Bella Cerise é uma loja online de moda feminina com peças prontas para enviar. Looks delicados, leves e
          com ar de editorial, escolhidos para quem gosta de estar sempre arrumada.
        </p>
        <p className="secao__texto secao__texto--pequeno">Texto de exemplo da demonstração. O texto final vem da dona da loja.</p>
      </Secao>

      <Secao rotulo="Trocas e direitos" titulo="Compra com segurança">
        <div className="duplo">
          <div className="caixa">
            <h3>Arrependimento</h3>
            <ul>
              <li>7 dias para desistir, conforme a lei</li>
              <li>Botão “Desistir da compra” no pedido</li>
            </ul>
          </div>
          <div className="caixa">
            <h3>Defeito</h3>
            <ul>
              <li>30 dias para avisar sobre defeito</li>
              <li>Sem troca comum, só por defeito</li>
            </ul>
          </div>
        </div>
      </Secao>

      <Secao rotulo="Clientes" titulo="O que dizem sobre nós" faixa>
        <div className="pendente">
          Espaço reservado para depoimentos <b>reais</b>.
          <br />
          Não inventamos depoimentos: entram aqui só quando houver clientes de verdade.
        </div>
      </Secao>

      <Secao rotulo="Dúvidas" titulo="Perguntas frequentes">
        <details>
          <summary>Como sei que meu pagamento foi aprovado?</summary>
          <p>
            A confirmação chega pelo sistema do pagamento e aparece na tela “Seu pedido está confirmado!”. Só então
            liberamos o botão do WhatsApp.
          </p>
        </details>
        <details>
          <summary>E se a peça esgotar enquanto pago?</summary>
          <p>Quem paga primeiro leva. Se esgotar, o valor é reembolsado em até 1 dia útil.</p>
        </details>
        <details>
          <summary>Posso comprar mais de uma peça?</summary>
          <p>Sim, não há limite por pedido. O limite é o estoque.</p>
        </details>
        <details>
          <summary>O frete está incluso?</summary>
          <p>Não. Entrega ou retirada é combinada pelo WhatsApp, e o custo da entrega é da cliente.</p>
        </details>
      </Secao>

      <footer className="rodape">
        <div className="marca marca--rodape">Bella Cerise</div>
        <div>Loja fictícia de demonstração</div>
        <div>CNPJ, endereço, e-mail, WhatsApp e Instagram: dados de exemplo (pendentes)</div>
        <button type="button" className="rodape__rever" onClick={onReverCortina}>
          Rever abertura da cortina
        </button>
      </footer>
    </>
  )
}

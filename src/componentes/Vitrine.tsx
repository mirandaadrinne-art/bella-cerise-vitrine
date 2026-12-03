import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { PECAS, type Peca } from '../dados/pecas'
import { moeda } from '../formatar'
import SeletorTamanho from './SeletorTamanho'
import './Vitrine.css'

export type VitrineRef = { irPara: (indice: number) => void }

type Props = {
  ref?: Ref<VitrineRef>
  escolhas: Record<string, string>
  onEscolher: (peca: Peca, tamanho: string) => void
  onAdicionar: (peca: Peca) => void
}

const limitar = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

// Movimento "Lente": o cartão do meio fica grande e de frente; os vizinhos ficam menores,
// mais claros e levemente inclinados. O arrastar é próprio (Pointer Events) e só cuida do
// movimento para os lados; a rolagem vertical da página continua com o navegador.
function quadro(d: number, cw: number) {
  const a = Math.abs(d)
  const m = limitar(a, 0, 1)
  return {
    transform: `perspective(1100px) translateX(${d * cw * 0.78}px) translateZ(${-m * 80}px) rotateY(${limitar(-d * 10, -14, 14)}deg) scale(${1 - m * 0.32})`,
    opacity: limitar(1 - m * 0.45 - Math.max(0, a - 1.6) * 0.6, 0, 1),
    zIndex: 100 - Math.round(a * 10),
  }
}

export default function Vitrine({ ref, escolhas, onEscolher, onAdicionar }: Props) {
  const cartoes = useRef<(HTMLDivElement | null)[]>([])
  const pos = useRef(2)
  const anim = useRef(0)
  const [atual, setAtual] = useState(2)
  const [aviso, setAviso] = useState(false)
  const arraste = useRef<{ x0: number; p0: number; ultimoX: number; t: number; v: number } | null>(null)
  const ultimo = PECAS.length - 1

  const largura = () => cartoes.current[0]?.offsetWidth ?? 300
  const passo = () => largura() * 0.58

  const pintar = useCallback(() => {
    const cw = largura()
    cartoes.current.forEach((el, i) => {
      if (!el) return
      const q = quadro(i - pos.current, cw)
      el.style.transform = q.transform
      el.style.opacity = String(q.opacity)
      if (el.parentElement) el.parentElement.style.zIndex = String(q.zIndex)
    })
    setAtual(limitar(Math.round(pos.current), 0, ultimo))
  }, [ultimo])

  const ir = useCallback(
    (alvo: number) => {
      cancelAnimationFrame(anim.current)
      const fim = limitar(alvo, 0, ultimo)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pos.current = fim
        pintar()
        return
      }
      const ini = pos.current
      const t0 = performance.now()
      const passoAnim = (t: number) => {
        const u = Math.min(1, (t - t0) / 520)
        pos.current = ini + (fim - ini) * (1 - Math.pow(1 - u, 3))
        pintar()
        if (u < 1) anim.current = requestAnimationFrame(passoAnim)
      }
      anim.current = requestAnimationFrame(passoAnim)
    },
    [pintar, ultimo],
  )

  useImperativeHandle(ref, () => ({ irPara: ir }), [ir])

  useEffect(() => {
    pintar()
    addEventListener('resize', pintar)
    return () => {
      removeEventListener('resize', pintar)
      cancelAnimationFrame(anim.current)
    }
  }, [pintar])

  const peca = PECAS[atual]
  const tamanho = escolhas[peca.id]

  return (
    <section aria-label="Novidades">
      <p className="rotulo vitrine__rotulo">Novidades da semana</p>
      <div
        className="trilho"
        tabIndex={0}
        role="region"
        aria-label="Vitrine de peças. Deslize para ver as próximas."
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return
          cancelAnimationFrame(anim.current)
          arraste.current = { x0: e.clientX, p0: pos.current, ultimoX: e.clientX, t: performance.now(), v: 0 }
          e.currentTarget.classList.add('trilho--arrastando')
          try {
            e.currentTarget.setPointerCapture(e.pointerId)
          } catch {
            /* sem captura, segue sem */
          }
        }}
        onPointerMove={(e) => {
          const a = arraste.current
          if (!a) return
          const t = performance.now()
          const dt = Math.max(1, t - a.t)
          a.v = 0.8 * a.v + 0.2 * (-(e.clientX - a.ultimoX) / passo() / dt)
          a.ultimoX = e.clientX
          a.t = t
          pos.current = limitar(a.p0 - (e.clientX - a.x0) / passo(), -0.35, ultimo + 0.35)
          pintar()
        }}
        onPointerUp={(e) => soltar(e.currentTarget)}
        onPointerCancel={(e) => soltar(e.currentTarget)}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            ir(atual + 1)
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            ir(atual - 1)
          }
        }}
      >
        {PECAS.map((p, i) => (
          <div className="encaixe" key={p.id}>
            <div
              className="cartao"
              ref={(el) => {
                cartoes.current[i] = el
              }}
            >
              <img src={p.foto} alt={p.nome} draggable={false} decoding="async" />
            </div>
          </div>
        ))}
      </div>

      <div className="vitrine__info" aria-live="polite">
        <h2 className="vitrine__nome">{peca.nome}</h2>
        <p className="vitrine__preco">{moeda(peca.preco)}</p>
      </div>

      <div className="pontos">
        {PECAS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Ver ${p.nome}`}
            aria-current={i === atual}
            onClick={() => ir(i)}
          />
        ))}
      </div>

      <SeletorTamanho
        tamanhos={peca.tamanhos}
        escolhido={tamanho}
        aviso={aviso}
        onEscolher={(t) => {
          setAviso(false)
          onEscolher(peca, t)
        }}
      />
      <p className={`vitrine__dica${aviso ? ' vitrine__dica--erro' : ''}`} role="status">
        {aviso
          ? 'Escolha um tamanho primeiro'
          : tamanho
            ? `Tamanho ${tamanho} escolhido`
            : 'Toque em um tamanho para poder adicionar'}
      </p>
      <div className="vitrine__acao">
        <button
          type="button"
          className={`botao-adicionar${tamanho ? '' : ' botao-adicionar--apagado'}`}
          onClick={() => {
            if (!tamanho) {
              setAviso(false)
              requestAnimationFrame(() => setAviso(true))
              return
            }
            onAdicionar(peca)
          }}
        >
          Adicionar à sacola
        </button>
      </div>
    </section>
  )

  function soltar(el: HTMLElement) {
    const a = arraste.current
    if (!a) return
    arraste.current = null
    el.classList.remove('trilho--arrastando')
    ir(Math.round(limitar(pos.current + a.v * 260, 0, ultimo)))
  }
}

import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import { peca } from '../dados/pecas'

export type ItemSacola = { pecaId: string; tamanho: string; qtd: number }

type Acao =
  | { tipo: 'adicionar'; pecaId: string; tamanho: string }
  | { tipo: 'quantidade'; pecaId: string; tamanho: string; qtd: number }
  | { tipo: 'remover'; pecaId: string; tamanho: string }

const mesmo = (a: ItemSacola, pecaId: string, tamanho: string) => a.pecaId === pecaId && a.tamanho === tamanho

function reduzir(itens: ItemSacola[], acao: Acao): ItemSacola[] {
  switch (acao.tipo) {
    case 'adicionar': {
      const existe = itens.some((i) => mesmo(i, acao.pecaId, acao.tamanho))
      if (existe) return itens.map((i) => (mesmo(i, acao.pecaId, acao.tamanho) ? { ...i, qtd: i.qtd + 1 } : i))
      return [...itens, { pecaId: acao.pecaId, tamanho: acao.tamanho, qtd: 1 }]
    }
    case 'quantidade':
      if (acao.qtd <= 0) return itens.filter((i) => !mesmo(i, acao.pecaId, acao.tamanho))
      return itens.map((i) => (mesmo(i, acao.pecaId, acao.tamanho) ? { ...i, qtd: acao.qtd } : i))
    case 'remover':
      return itens.filter((i) => !mesmo(i, acao.pecaId, acao.tamanho))
  }
}

type Valor = {
  itens: ItemSacola[]
  quantidade: number
  total: number
  adicionar: (pecaId: string, tamanho: string) => void
  mudarQuantidade: (pecaId: string, tamanho: string, qtd: number) => void
  remover: (pecaId: string, tamanho: string) => void
}

const Contexto = createContext<Valor | null>(null)

export function SacolaProvider({ children }: { children: ReactNode }) {
  const [itens, enviar] = useReducer(reduzir, [])
  const valor = useMemo<Valor>(
    () => ({
      itens,
      quantidade: itens.reduce((s, i) => s + i.qtd, 0),
      // Total só para mostrar na tela. O preço de verdade vem sempre do banco (etapa 3).
      total: itens.reduce((s, i) => s + i.qtd * (peca(i.pecaId)?.preco ?? 0), 0),
      adicionar: (pecaId, tamanho) => enviar({ tipo: 'adicionar', pecaId, tamanho }),
      mudarQuantidade: (pecaId, tamanho, qtd) => enviar({ tipo: 'quantidade', pecaId, tamanho, qtd }),
      remover: (pecaId, tamanho) => enviar({ tipo: 'remover', pecaId, tamanho }),
    }),
    [itens],
  )
  return <Contexto value={valor}>{children}</Contexto>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSacola() {
  const v = useContext(Contexto)
  if (!v) throw new Error('useSacola precisa estar dentro de SacolaProvider')
  return v
}

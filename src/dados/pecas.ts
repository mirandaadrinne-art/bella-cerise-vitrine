// DADOS DE EXEMPLO da loja fictícia (demonstração).
// Nomes, preços e tamanhos são exemplos. Na loja de verdade, a dona cadastra tudo no painel.

export type Peca = {
  id: string
  nome: string
  foto: string
  preco: number
  tamanhos: string[]
}

const NORMAL = ['P', 'M', 'G', 'GG']
const UNICO = ['Único']
const foto = (n: number) => `${import.meta.env.BASE_URL}assets/p${n}.jpg`

export const PECAS: Peca[] = [
  { id: 'top-trico-rose', nome: 'Top Tricô Rosé', foto: foto(1), preco: 119.9, tamanhos: UNICO },
  { id: 'calca-pantalona-gelo', nome: 'Calça Pantalona Gelo', foto: foto(2), preco: 189.9, tamanhos: NORMAL },
  { id: 'blazer-creme', nome: 'Blazer Creme', foto: foto(3), preco: 279.9, tamanhos: NORMAL },
  { id: 'vestido-cereja', nome: 'Vestido Cereja', foto: foto(4), preco: 249.9, tamanhos: NORMAL },
  { id: 'conjunto-rose', nome: 'Conjunto Rosé', foto: foto(5), preco: 299.9, tamanhos: UNICO },
  { id: 'saia-plissada-champanhe', nome: 'Saia Plissada Champanhe', foto: foto(6), preco: 159.9, tamanhos: UNICO },
  { id: 'blusa-de-cetim', nome: 'Blusa de Cetim', foto: foto(7), preco: 129.9, tamanhos: UNICO },
  { id: 'vestido-slip-rose', nome: 'Vestido Slip Rosé', foto: foto(8), preco: 219.9, tamanhos: NORMAL },
]

export const peca = (id: string) => PECAS.find((p) => p.id === id)

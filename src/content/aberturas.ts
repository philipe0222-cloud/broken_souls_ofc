// ============================================================================
// ABERTURAS (wallpapers do topo de cada rota).
// Mapa central: rota -> arte, posição no desktop (pos) e no celular (posM).
// A arte é só fundo CSS decorativo do topo da rota indicada; o corpo do site não a usa,
// e ela não entra em galerias, cards ou fichas. Só a rota atual carrega a sua imagem.
// Para trocar o recorte, ajuste pos/posM (sintaxe de background-position).
// ============================================================================
export interface Abertura {
  img: string
  pos: string
  posM: string
  w: number
  h: number
  nome: string
}

export const aberturas: Record<string, Abertura> = {
  '/': {
    img: '/static/img/broken-souls/fundos/cidade.webp',
    pos: 'center 45%',
    posM: 'center',
    w: 1760,
    h: 586,
    nome: 'Início'
  },
  '/novidades': {
    img: '/static/img/broken-souls/fundos/parede.webp',
    pos: 'center',
    posM: 'center 47%',
    w: 1672,
    h: 941,
    nome: 'Informações novas'
  },
  '/personagens': {
    img: '/static/img/broken-souls/fundos/atirador.webp',
    pos: 'center 32%',
    posM: '35% center',
    w: 1672,
    h: 941,
    nome: 'Personagens'
  },
  '/sistemas': {
    img: '/static/img/broken-souls/fundos/espaco.webp',
    pos: 'center 50%',
    posM: '67% center',
    w: 1672,
    h: 941,
    nome: 'Sistema de poderes'
  },
  '/objetos': {
    img: '/static/img/broken-souls/fundos/itens.webp',
    pos: 'center',
    posM: 'center',
    w: 1760,
    h: 586,
    nome: 'Objetos importantes'
  },
  '/worldbook': {
    img: '/static/img/broken-souls/fundos/cemiterio.webp',
    pos: 'center 50%',
    posM: '64% center',
    w: 1672,
    h: 941,
    nome: 'Locais'
  },
  '/capitulos': {
    img: '/static/img/broken-souls/fundos/livros.webp',
    pos: 'center',
    posM: '65% center',
    w: 1760,
    h: 586,
    nome: 'Capítulos'
  },
  '/preferencias': {
    img: '/static/img/broken-souls/fundos/codigos.webp',
    pos: 'center',
    posM: 'center',
    w: 1672,
    h: 941,
    nome: 'Configurações'
  }
}

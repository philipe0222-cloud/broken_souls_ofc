// ============================================================================
// CONFIGURAÇÕES GERAIS DO SITE  (edite aqui nome, sinopse, créditos e menu)
// ============================================================================

export const site = {
  name: 'BROKEN SOULS',
  tagline: 'Fantasia urbana, drama pessoal e mistério existencial.',
  description:
    'Site oficial de Broken Souls: obra original de fantasia urbana com influência de anime. Capítulos, personagens, universo e enciclopédia.',
  /** Nome do autor. Se vazio, nenhum nome é exibido nos créditos. */
  author: '',
  /** Capa da obra. Para usar uma capa real, coloque o arquivo em public/static/art/ e informe aqui. */
  cover: null as null | { src: string; alt: string },
  synopsis:
    'Em Cinderfall, uma metrópole onde torres modernas dividem espaço com construções góticas, Spike começa a faculdade de programação tentando encontrar um caminho para sua vida. A amizade com Aiden, estudante de música, cresce aos poucos — até que acontecimentos inexplicáveis passam a atravessar a rotina dos dois. Com a aproximação de Annie, prima de Spike, os três mergulham em um universo de manifestações espirituais, registros contraditórios e perguntas que a sociedade prefere evitar. Enquanto constroem seus vínculos e se aproximam dos Demons of the Dusk, descobrem que compreender o mundo pode exigir questionar a própria existência.',
  themes: [
    'Amizade',
    'Solidão',
    'Preconceito',
    'Corrupção',
    'Desigualdade',
    'Identidade',
    'Afeto',
    'Responsabilidade'
  ],
  /** Créditos exibidos no rodapé e em /sobre. Adicione linhas livremente. */
  credits: [
    'BROKEN SOULS é uma obra original. Todos os direitos reservados.',
    'Logo e artes dos personagens são oficiais. As composições do universo (lugares) ainda são provisórias e serão substituídas.'
  ]
}

export const nav = [
  { label: 'Início', href: '/' },
  { label: 'A obra', href: '/obra' },
  { label: 'Capítulos', href: '/capitulos' },
  { label: 'Personagens', href: '/personagens' },
  {
    label: 'Universo',
    href: '/universo',
    children: [
      { label: 'Worldbook', href: '/worldbook', hint: 'Regiões, cidades e lugares' },
      { label: 'Souls e regras', href: '/sistemas', hint: 'Como a energia espiritual funciona' },
      { label: 'Glossário', href: '/glossario', hint: 'Termos do universo, de A a Z' },
      { label: 'Objetos importantes', href: '/objetos', hint: 'Itens que marcam a história' },
      { label: 'Demons of the Dusk', href: '/dd', hint: 'A equipe do sobrenatural' },
      { label: 'Galeria', href: '/galeria', hint: 'Artes e composições' }
    ]
  },
  { label: 'Novidades', href: '/novidades' }
]

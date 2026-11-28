import type { Place } from '../types'

// ============================================================================
// WORLDBOOK: regiões, cidades e lugares.
// O mapa é ESQUEMÁTICO (sem distâncias nem fronteiras definitivas).
// Coordenadas "map" vão de 0 a 100 (x = oeste→leste, y = norte→sul).
// O nome do planeta e o ano ainda não estão definidos.
// ============================================================================

export const places: Place[] = [
  {
    id: 'lugar-cinderfall',
    slug: 'cinderfall',
    title: 'Cinderfall',
    kind: 'Metrópole',
    category: 'Cidades e litoral',
    motif: 'skyline',
    location: 'Litoral sul. É a metrópole principal.',
    map: { x: 62, y: 84 },
    order: 1,
    status: 'published',
    summary:
      'Metrópole principal no litoral sul. Torres modernas, luzes frias e construções góticas preservadas dividem o mesmo horizonte.',
    image: '/static/img/broken-souls/lugares/cinderfall.png',
    alt: 'Vista noturna de Cinderfall, com torres modernas iluminadas sob um céu carregado.',
    gallery: [
      {
        image: '/static/img/broken-souls/lugares/cinderfall-litoral.png',
        caption: 'Litoral de Cinderfall à noite.',
        alt: 'Praia noturna com palmeiras em primeiro plano, ondas sob a lua e a cidade iluminada ao fundo.'
      },
      {
        image: '/static/img/broken-souls/lugares/cinderfall-lua.png',
        caption: 'Telhados e luzes sob a lua.',
        alt: 'Vista elevada dos telhados de Cinderfall sob a lua, com prédios e ruas iluminados em tons violeta.'
      },
      {
        image: '/static/img/broken-souls/lugares/cinderfall-rua.png',
        caption: 'Uma rua molhada depois da chuva.',
        alt: 'Rua urbana molhada à noite, cercada por prédios escuros com janelas iluminadas.'
      }
    ],
    related: ['pers:spike', 'pers:aiden', 'pers:annie', 'lugar:baixios-de-moura', 'lugar:vespera', 'dd'],
    body: `
## Visão geral

Cinderfall é a metrópole principal, no litoral sul. Torres modernas dividem espaço com construções góticas preservadas, e as luzes frias da cidade se refletem em vidro, pedra e chuva.

## Paisagem urbana

O transporte elevado corta o horizonte entre arranha-céus e fachadas antigas. A cidade combina o futuro anunciado nos painéis com a pedra escura de prédios que resistiram ao tempo.

## Vida cotidiana

Os bairros não recebem a mesma infraestrutura: alguns têm serviços constantes e outros convivem com manutenção irregular. O contraste entre o que a cidade anuncia e o que chega aos bairros faz parte do cotidiano.

É em Cinderfall que fica a universidade onde Spike, Aiden e Annie estudam, e a cidade abriga a música e a rotina do trio.

## Lugares de interesse

- A universidade, onde o trio estuda.
- O transporte elevado, que corta a paisagem urbana.
- Os bairros residenciais, onde a infraestrutura chega de formas diferentes.

## Localização relativa

Fica no litoral sul. Os [Baixios de Moura](/worldbook/baixios-de-moura) ocupam o litoral sudoeste, e [Véspera](/worldbook/vespera) fica no interior, a oeste. Veja o [mapa esquemático](/worldbook#mapa).
`
  },
  {
    id: 'lugar-vespera',
    slug: 'vespera',
    title: 'Véspera',
    kind: 'Região',
    category: 'Interior',
    motif: 'canal',
    location: 'Interior, a oeste de Cinderfall.',
    map: { x: 34, y: 66 },
    order: 2,
    status: 'published',
    summary:
      'Interior a oeste de Cinderfall. Canais, ruas de pedra, igrejas, torres de relógio e tecnologia incorporada às fachadas antigas.',
    image: '/static/img/broken-souls/lugares/vespera.png',
    alt: 'Vista noturna de Véspera, com ruas de pedra, pontes e construções góticas sob um céu violeta.',
    related: ['lugar:cinderfall', 'lugar:mata-de-neral', 'lugar:vale-de-ambar'],
    body: `
## Visão geral

Véspera fica no interior, a oeste de [Cinderfall](/worldbook/cinderfall). É uma região de canais e ruas de pedra, com igrejas e torres de relógio.

## Paisagem

A tecnologia aparece incorporada às fachadas antigas.

## Vida cotidiana

Canais, igrejas e torres de relógio marcam a paisagem de ruas de pedra.

## Localização relativa

Interior, a oeste de Cinderfall. A [Mata de Neral](/worldbook/mata-de-neral) fica no noroeste, entre Véspera e as serras.
`
  },
  {
    id: 'lugar-vale-de-ambar',
    slug: 'vale-de-ambar',
    title: 'Vale de Âmbar',
    kind: 'Região',
    category: 'Interior',
    motif: 'valley',
    location: 'Sudoeste do interior.',
    climate: 'Outonos de bosques alaranjados.',
    map: { x: 18, y: 74 },
    order: 3,
    status: 'published',
    summary:
      'Sudoeste do interior. Vilas de madeira e pedra, bosques alaranjados no outono, feiras e luzes acolhedoras.',
    image: '/static/img/broken-souls/lugares/vale-de-ambar.png',
    alt: 'Vila de pedra no Vale de Âmbar sob uma lua alaranjada de outono.',
    related: ['pers:annie', 'lugar:vespera', 'lugar:baixios-de-moura'],
    body: `
## Visão geral

O Vale de Âmbar fica no sudoeste do interior. É uma região de vilas de madeira e pedra, com bosques alaranjados no outono.

## Vida cotidiana

Feiras e luzes acolhedoras marcam as vilas de madeira e pedra.

## Quem vem daqui

[Annie](/personagens/annie) cresceu no Vale de Âmbar. Foi lá que, com uma avó encadernadora, aprendeu a gostar de livros, anotações e histórias locais.

## Localização relativa

Sudoeste do interior. Os rios que descem das serras alcançam os vales e os baixios. Veja também [Véspera](/worldbook/vespera).
`
  },
  {
    id: 'lugar-mata-de-neral',
    slug: 'mata-de-neral',
    title: 'Mata de Neral',
    kind: 'Região',
    category: 'Interior',
    motif: 'forest',
    location: 'Noroeste, entre Véspera e as serras.',
    climate: 'Neblina entre as árvores altas.',
    map: { x: 28, y: 40 },
    order: 4,
    status: 'published',
    summary:
      'Noroeste, entre Véspera e as serras. Neblina, bosques altos, estradas antigas, capelas e pontos com fenômenos difíceis de explicar.',
    image: '/static/img/broken-souls/lugares/mata-de-neral.png',
    alt: 'Bosque escuro e enevoado na Mata de Neral, com árvores altas sob a luz da lua.',
    gallery: [
      {
        image: '/static/img/broken-souls/lugares/mata-de-neral-cemiterio.png',
        caption: 'Cemitério antigo sob a lua.',
        alt: 'Cemitério antigo em uma mata escura, com lápides, uma capela e um corvo sob a lua.'
      },
      {
        image: '/static/img/broken-souls/lugares/mata-de-neral-capela.png',
        caption: 'Ruínas entre as árvores.',
        alt: 'Uma antiga construção e uma estátua de anjo entre árvores e neblina.'
      },
      {
        image: '/static/img/broken-souls/lugares/mata-de-neral-lago.png',
        caption: 'Lago na mata durante a noite.',
        alt: 'Lago escuro cercado por árvores e vegetação sob a luz da lua.'
      }
    ],
    related: ['lugar:vespera', 'lugar:serra-de-isen', 'sis:souls'],
    body: `
## Visão geral

A Mata de Neral fica no noroeste, entre [Véspera](/worldbook/vespera) e as serras. É coberta de neblina e bosques altos.

## Paisagem

Estradas antigas atravessam a mata, e há capelas pelo caminho.

## Fenômenos

Há pontos onde acontecem fenômenos difíceis de explicar.

## Localização relativa

Noroeste, entre [Véspera](/worldbook/vespera) e as serras, como a [Serra de Isen](/worldbook/serra-de-isen).
`
  },
  {
    id: 'lugar-serra-de-isen',
    slug: 'serra-de-isen',
    title: 'Serra de Isen',
    kind: 'Região',
    category: 'Serras e planaltos',
    motif: 'mountain',
    location: 'Norte.',
    climate: 'Montanhas nevadas.',
    map: { x: 50, y: 14 },
    order: 5,
    status: 'published',
    summary:
      'Norte. Montanhas nevadas, lagos, povoados aquecidos, instalações de pesquisa e ruínas no gelo.',
    related: ['lugar:mata-de-neral', 'lugar:planalto-carmesim'],
    body: `
## Visão geral

A Serra de Isen ocupa o norte. É uma região de montanhas nevadas e lagos.

## Vida cotidiana

Povoados aquecidos, instalações de pesquisa e ruínas no gelo compõem a paisagem.

## Os rios

Os rios descem das serras até os vales e os baixios, ligando o norte ao restante do mapa.

## Localização relativa

Norte. Além das montanhas, a nordeste, fica o [Planalto Carmesim](/worldbook/planalto-carmesim). A [Mata de Neral](/worldbook/mata-de-neral) fica entre Véspera e as serras.
`
  },
  {
    id: 'lugar-planalto-carmesim',
    slug: 'planalto-carmesim',
    title: 'Planalto Carmesim',
    kind: 'Região',
    category: 'Serras e planaltos',
    motif: 'mesa',
    location: 'Nordeste, além das montanhas.',
    map: { x: 82, y: 30 },
    order: 6,
    status: 'published',
    summary:
      'Nordeste, além das montanhas. Vegetação avermelhada, grandes colunas naturais de pedra e povoados sobre elevações.',
    related: ['lugar:serra-de-isen'],
    body: `
## Visão geral

O Planalto Carmesim fica no nordeste, além das montanhas. Sua vegetação é avermelhada.

## Paisagem

Grandes colunas naturais de pedra se erguem na paisagem, e povoados ocupam as elevações.

## Localização relativa

Nordeste, além das montanhas da [Serra de Isen](/worldbook/serra-de-isen).
`
  },
  {
    id: 'lugar-baixios-de-moura',
    slug: 'baixios-de-moura',
    title: 'Baixios de Moura',
    kind: 'Região',
    category: 'Cidades e litoral',
    motif: 'canal',
    location: 'Litoral sudoeste.',
    climate: 'Bairros parcialmente alagados.',
    map: { x: 40, y: 90 },
    order: 7,
    status: 'published',
    summary:
      'Litoral sudoeste. Canais, instalações portuárias deterioradas, bairros parcialmente alagados e comunidades afetadas pelo abandono de infraestrutura.',
    related: ['pers:aiden', 'lugar:cinderfall'],
    body: `
## Visão geral

Os Baixios de Moura ficam no litoral sudoeste. Canais cortam a região, onde instalações portuárias deterioradas e bairros parcialmente alagados contam uma história de abandono de infraestrutura.

## Vida cotidiana

As comunidades são afetadas pelo abandono de infraestrutura.

## Quem passou por aqui

[Aiden](/personagens/aiden) passou parte da infância nos Baixios de Moura, onde a família precisou trocar de moradia mais de uma vez por problemas de manutenção e aumento dos aluguéis.

## Desigualdade entre regiões

As regiões pertencem à mesma época. Acesso, manutenção e riqueza explicam as diferenças tecnológicas e de qualidade de vida.

## Localização relativa

No litoral sudoeste. [Cinderfall](/worldbook/cinderfall) fica no litoral sul.
`
  }
]

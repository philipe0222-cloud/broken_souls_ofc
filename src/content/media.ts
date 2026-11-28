import type { MediaItem } from '../types'

// ============================================================================
// GALERIA / MÍDIA.
// Arquivos ficam em public/static/art/. Para uma arte oficial, adicione um item
// com "provisional: false", "alt" descritivo e "status: 'published'".
// As composições abaixo são PROVISÓRIAS e podem ser removidas ou substituídas.
// ============================================================================

export const media: MediaItem[] = [
  {
    id: 'm-spike-uniforme',
    src: '/static/img/skins/uniforme.webp',
    title: 'Spike · Uniforme listrado',
    alt: 'Spike de corpo inteiro com moletom preto de gola alta com listras brancas, calça cargo preta, mochila e tênis roxos e brancos.',
    caption: 'Visual principal de Spike.',
    fit: 'contain',
    status: 'published',
    order: 0
  },
  {
    id: 'm-spike-caveira',
    src: '/static/img/skins/caveira.webp',
    title: 'Spike · Caveira e cargo',
    alt: 'Spike de corpo inteiro com camiseta larga de estampa roxa de caveira, corrente com cruz, bermuda cargo e tênis baixos roxos.',
    caption: 'Skin de Spike.',
    fit: 'contain',
    status: 'published',
    order: 0.1
  },
  {
    id: 'm-spike-tropical',
    src: '/static/img/skins/tropical.webp',
    title: 'Spike · Tropical',
    alt: 'Spike de corpo inteiro com chapéu bucket, camisa e bermuda de folhas em preto e cinza e tênis pretos com detalhes roxos.',
    caption: 'Skin de Spike.',
    fit: 'contain',
    status: 'published',
    order: 0.2
  },
  {
    id: 'm-spike-ossos',
    src: '/static/img/skins/ossos.webp',
    title: 'Spike · Ossos',
    alt: 'Spike de corpo inteiro com moletom de capuz e calça jogger estampados com costelas e ossos, e tênis roxos e brancos.',
    caption: 'Skin de Spike.',
    fit: 'contain',
    status: 'published',
    order: 0.3
  },
  {
    id: 'm-aiden-camiseta-grafica',
    src: '/static/img/broken-souls/personagens/aiden/camiseta-grafica.png',
    title: 'Aiden · Camiseta gráfica',
    alt: 'Aiden de corpo inteiro com camiseta preta estampada sobre mangas brancas, calça preta larga e tênis pretos e vermelhos.',
    caption: 'Visual alternativo de Aiden.',
    fit: 'contain',
    status: 'published',
    order: 0.31
  },
  {
    id: 'm-aiden-camisa-xadrez',
    src: '/static/img/broken-souls/personagens/aiden/camisa-xadrez.png',
    title: 'Aiden · Camisa xadrez',
    alt: 'Aiden de corpo inteiro com camisa xadrez vermelha e preta aberta sobre camiseta branca, calça preta larga e tênis pretos.',
    caption: 'Visual de Aiden.',
    fit: 'contain',
    status: 'published',
    order: 0.32
  },
  {
    id: 'm-aiden-colete',
    src: '/static/img/broken-souls/personagens/aiden/colete-e-gravata.png',
    title: 'Aiden · Colete e gravata',
    alt: 'Aiden de corpo inteiro com camisa branca, colete escuro estampado de vermelho, gravata preta, calça cargo larga e tênis pretos e vermelhos.',
    caption: 'Visual de Aiden.',
    fit: 'contain',
    status: 'published',
    order: 0.33
  },
  {
    id: 'm-salao-violeta',
    src: '/static/img/broken-souls/lugares/salao-violeta.png',
    title: 'Salão de pedra sob luz violeta',
    alt: 'Salão amplo de pedra escura com escadaria, passarelas e painéis iluminados em violeta.',
    caption: 'Cena de arquitetura gótica.',
    status: 'published',
    order: 0.34
  },
  {
    id: 'm-salao-estatua',
    src: '/static/img/broken-souls/lugares/salao-estatua.png',
    title: 'Salão monumental com estátua',
    alt: 'Salão monumental com colunas, uma grande estátua sentada e estandartes violetas.',
    caption: 'Cena de arquitetura gótica.',
    status: 'published',
    order: 0.35
  },
  {
    id: 'm-esqueleto',
    src: '/static/img/fundo-esqueleto.webp',
    title: 'O Esqueleto',
    alt: 'Um esqueleto gigante de cabeça erguida entre ruínas góticas, tumbas e espinhos sob um céu escuro cortado por nuvens roxas e uma lua crescente.',
    caption: 'Arte oficial: o Esqueleto sobre Cinderfall.',
    fit: 'contain',
    status: 'published',
    order: 0.4
  },
  {
    id: 'm-hero',
    src: '/static/art/hero.svg',
    title: 'Noite em Cinderfall',
    alt: 'Composição provisória: silhueta de uma cidade com torres góticas e arranha-céus sob uma lua grande, com morcegos e estrelas pontiagudas.',
    caption: 'Composição provisória da atmosfera de Cinderfall.',
    provisional: true,
    status: 'published',
    order: 1
  },
  {
    id: 'm-skyline',
    src: '/static/art/skyline.svg',
    title: 'Torres e luzes frias',
    alt: 'Composição provisória: torres modernas e góticas ao anoitecer.',
    caption: 'Motivo provisório: metrópole.',
    provisional: true,
    status: 'published',
    order: 2
  },
  {
    id: 'm-canal',
    src: '/static/art/canal.svg',
    title: 'Canais e torres de relógio',
    alt: 'Composição provisória: canal entre construções de pedra com uma torre de relógio ao fundo.',
    caption: 'Motivo provisório: canais.',
    provisional: true,
    status: 'published',
    order: 3
  },
  {
    id: 'm-valley',
    src: '/static/art/valley.svg',
    title: 'Vale de bosques alaranjados',
    alt: 'Composição provisória: colinas com árvores e pequenas luzes de vilarejo.',
    caption: 'Motivo provisório: vale.',
    provisional: true,
    status: 'published',
    order: 4
  },
  {
    id: 'm-forest',
    src: '/static/art/forest.svg',
    title: 'Mata sob neblina',
    alt: 'Composição provisória: troncos altos em neblina com uma capela ao longe.',
    caption: 'Motivo provisório: mata.',
    provisional: true,
    status: 'published',
    order: 5
  },
  {
    id: 'm-mountain',
    src: '/static/art/mountain.svg',
    title: 'Serra nevada',
    alt: 'Composição provisória: montanhas nevadas ao redor de um lago.',
    caption: 'Motivo provisório: serra.',
    provisional: true,
    status: 'published',
    order: 6
  },
  {
    id: 'm-mesa',
    src: '/static/art/mesa.svg',
    title: 'Colunas de pedra carmesim',
    alt: 'Composição provisória: grandes colunas de pedra sobre um planalto avermelhado.',
    caption: 'Motivo provisório: planalto.',
    provisional: true,
    status: 'published',
    order: 7
  },
  {
    id: 'm-vespera',
    src: '/static/img/broken-souls/lugares/vespera.png',
    title: 'Véspera · Cidade violeta',
    alt: 'Vista de uma cidade gótica à noite, com ruas de pedra, pontes e uma estátua sob um céu violeta.',
    caption: 'Imagem principal de Véspera.',
    status: 'published',
    order: 7.5
  },
  {
    id: 'm-cinderfall',
    src: '/static/img/broken-souls/lugares/cinderfall.png',
    title: 'Cinderfall · Torres noturnas',
    alt: 'Vista noturna de Cinderfall, com torres modernas iluminadas sob um céu carregado.',
    caption: 'Imagem principal de Cinderfall.',
    status: 'published',
    order: 8
  },
  {
    id: 'm-cinderfall-litoral',
    src: '/static/img/broken-souls/lugares/cinderfall-litoral.png',
    title: 'Cinderfall · Litoral noturno',
    alt: 'Praia noturna com palmeiras em primeiro plano, ondas sob a lua e a cidade iluminada ao fundo.',
    status: 'published',
    order: 9
  },
  {
    id: 'm-cinderfall-lua',
    src: '/static/img/broken-souls/lugares/cinderfall-lua.png',
    title: 'Cinderfall · Telhados sob a lua',
    alt: 'Vista elevada dos telhados de Cinderfall sob a lua, com prédios e ruas iluminados em tons violeta.',
    status: 'published',
    order: 10
  },
  {
    id: 'm-cinderfall-rua',
    src: '/static/img/broken-souls/lugares/cinderfall-rua.png',
    title: 'Cinderfall · Rua depois da chuva',
    alt: 'Rua urbana molhada à noite, cercada por prédios escuros com janelas iluminadas.',
    status: 'published',
    order: 11
  },
  {
    id: 'm-mata-neral',
    src: '/static/img/broken-souls/lugares/mata-de-neral.png',
    title: 'Mata de Neral · Bosque enevoado',
    alt: 'Bosque escuro e enevoado na Mata de Neral, com árvores altas sob a luz da lua.',
    caption: 'Imagem principal da Mata de Neral.',
    status: 'published',
    order: 12
  },
  {
    id: 'm-mata-neral-cemiterio',
    src: '/static/img/broken-souls/lugares/mata-de-neral-cemiterio.png',
    title: 'Mata de Neral · Cemitério antigo',
    alt: 'Cemitério antigo em uma mata escura, com lápides, uma capela e um corvo sob a lua.',
    status: 'published',
    order: 13
  },
  {
    id: 'm-mata-neral-capela',
    src: '/static/img/broken-souls/lugares/mata-de-neral-capela.png',
    title: 'Mata de Neral · Ruínas entre árvores',
    alt: 'Uma antiga construção e uma estátua de anjo entre árvores e neblina.',
    status: 'published',
    order: 14
  },
  {
    id: 'm-mata-neral-lago',
    src: '/static/img/broken-souls/lugares/mata-de-neral-lago.png',
    title: 'Mata de Neral · Lago noturno',
    alt: 'Lago escuro cercado por árvores e vegetação sob a luz da lua.',
    status: 'published',
    order: 15
  },
  {
    id: 'm-vale-de-ambar',
    src: '/static/img/broken-souls/lugares/vale-de-ambar.png',
    title: 'Vale de Âmbar · Vila no outono',
    alt: 'Vila de pedra no Vale de Âmbar sob uma lua alaranjada de outono.',
    caption: 'Imagem principal do Vale de Âmbar.',
    status: 'published',
    order: 16
  }
]

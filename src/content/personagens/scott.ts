import type { Character } from '../../types'

// SCOTT. Publique apenas informações confirmadas: alma, patente e equipamento
// ficam em branco até o autor definir (campos vazios não aparecem no site).
const base = '/static/img/broken-souls/personagens/scott'

const character: Character = {
  id: 'pers-scott',
  slug: 'scott',
  name: 'Scott',
  title: 'Scott',
  role: 'Antagonista',
  initial: 'S',
  accent: 'scott',
  color: '#a3a8c2',
  colorLight: '#4a4f68',
  image: `${base}/retrato.webp`,
  imageW: 1024,
  imageH: 1280,
  alt: 'Retrato de Scott diante de um carro azul, à noite, de moletom preto com listras brancas e correntes.',
  skins: [
    {
      id: 'uniforme-listrado',
      name: 'Uniforme listrado',
      note: 'Visual principal e tênis azul',
      main: true,
      aliases: ['principal'],
      image: `${base}/uniforme-listrado.webp`,
      w: 1000,
      h: 1500,
      alt: 'Scott de corpo inteiro com o uniforme listrado: moletom preto de gola alta com listras brancas, calça cargo preta com correntes e tênis azul.'
    }
  ],
  summary:
    'Antagonista da história. Seu visual combina o uniforme listrado com um tênis azul, e o azul domina o retrato oficial, ao lado de um carro azul.',
  status: 'published',
  order: 4,
  category: 'Antagonista',
  related: ['sis:souls'],
  facts: [
    ['Papel', 'Antagonista'],
    ['Cor de destaque', 'Azul'],
    ['Visual principal', 'Uniforme listrado']
  ],
  body: `
## Aparência e presença

O visual conhecido de Scott é o **uniforme listrado**: moletom preto de gola alta com listras brancas, calça cargo preta com correntes e **tênis azul**. O azul é também a cor do retrato oficial, em que ele aparece diante de um carro azul, sob a lua e as luzes frias da cidade.

## Na história

Scott aparece como **antagonista**. Novas informações sobre ele serão publicadas aqui conforme a obra for revelando mais.
`
}

export default character

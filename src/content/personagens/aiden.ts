import type { Character } from '../../types'

// AIDEN (sempre com E). Veja _modelo.ts para os campos disponíveis.
const base = '/static/img/broken-souls/personagens/aiden'

const character: Character = {
  id: 'pers-aiden',
  slug: 'aiden',
  name: 'Aiden',
  title: 'Aiden',
  role: 'Trio inicial',
  subtitle: 'Estudante de música e guitarrista',
  initial: 'A',
  accent: 'aiden',
  color: '#8f7bea',
  colorLight: '#4b3aa8',
  image: `${base}/retrato.webp`,
  imageW: 1024,
  imageH: 1280,
  alt: 'Retrato de Aiden sob uma lua vermelha, de cabelo preto e branco e moletom preto com listras brancas.',
  skins: [
    {
      id: 'camiseta-grafica',
      name: 'Camiseta gráfica',
      image: `${base}/camiseta-grafica.png`,
      w: 768,
      h: 1152,
      alt: 'Aiden de corpo inteiro com camiseta preta estampada sobre mangas brancas, calça preta larga e tênis pretos e vermelhos.'
    },
    {
      id: 'camisa-xadrez',
      name: 'Camisa xadrez',
      note: 'Camisa vermelha e preta sobre camiseta branca',
      image: `${base}/camisa-xadrez.png`,
      w: 768,
      h: 1152,
      alt: 'Aiden de corpo inteiro com camisa xadrez vermelha e preta aberta sobre camiseta branca, calça preta larga e tênis pretos.'
    },
    {
      id: 'colete-e-gravata',
      name: 'Colete e gravata',
      note: 'Visual formal em preto e vermelho',
      image: `${base}/colete-e-gravata.png`,
      w: 768,
      h: 1152,
      alt: 'Aiden de corpo inteiro com camisa branca, colete escuro estampado de vermelho, gravata preta, calça cargo larga e tênis pretos e vermelhos.'
    },
    {
      id: 'uniforme-listrado',
      name: 'Uniforme listrado',
      note: 'Visual principal · moletom listrado e botas vermelhas',
      main: true,
      aliases: ['principal'],
      image: `${base}/uniforme-listrado.webp`,
      w: 1000,
      h: 1500,
      alt: 'Aiden de corpo inteiro com o uniforme listrado: moletom preto de gola alta com listras brancas, calça preta e botas vermelhas.'
    }
  ],
  association: 'Vampiro',
  associationRef: 'gloss:vampiro',
  aspect: 'Vínculo',
  summary:
    'Jovem de 20 anos, estudante de música e guitarrista. Quieto, atento e seletivo, de humor seco; sente intensamente, mas só fala de sentimentos com quem conquistou sua confiança.',
  status: 'published',
  order: 2,
  category: 'Trio inicial',
  related: ['pers:spike', 'pers:annie', 'lugar:baixios-de-moura', 'lugar:cinderfall', 'sis:souls', 'sis:aspectos', 'gloss:vampiro'],
  facts: [
    ['Idade', '20 anos'],
    ['Altura', 'aprox. 1,81 m'],
    ['Ocupação', 'Estudante de música e guitarrista'],
    ['Cidade', 'Cinderfall'],
    ['Origem', 'Baixios de Moura (parte da infância)'],
    ['Alma', 'Vampiro'],
    ['Aspecto', 'Vínculo'],
    ['Cores', 'Vermelho, branco e preto'],
    ['Visual principal', 'Uniforme listrado'],
    ['Poderes', 'Sombras']
  ],
  body: `
## Aparência e presença

Aproximadamente 1,81 m, corpo magro, cabelo em preto e branco, olhos avermelhados, brincos e uma tatuagem escura no pescoço. Usa peças sobrepostas, camisetas de bandas, calças pretas gastas, acessórios de metal e detalhes vermelhos, como as botas vermelhas do uniforme listrado.

A aparência vampiresca é uma escolha estética de que ele gosta. Seus movimentos costumam ser econômicos; observa antes de participar.

## Visuais

O visual principal de Aiden é o **uniforme listrado**, com moletom preto de listras brancas e botas vermelhas. Ele também aparece de **camiseta gráfica**, **camisa xadrez** e **colete e gravata**.

## Personalidade

Quieto, atento e seletivo. Sente intensamente, mas se incomoda com a perda de controle que certas emoções provocam. Quando não sabe o que dizer, ocupa as mãos: ajusta as cordas da guitarra, mexe num cabo ou arruma os anéis. Fala de sentimentos com quem conquistou sua confiança, em conversas privadas e sem pressão.

É paciente com silêncio e consegue apreciar companhia sem precisar preenchê-la. Tem humor seco, percebe absurdos rapidamente e gosta de provocar Spike com comentários curtos. Com pessoas íntimas, é capaz de ficar animado explicando um timbre ou um trecho de música por muito mais tempo do que pretendia.

## Qualidades

Cumpre combinados, guarda confidências, respeita limites e presta atenção ao que os outros dizem. Em uma situação difícil, tende a manter a cabeça funcionando. Demonstra lealdade por atitudes consistentes e percebe alterações no comportamento de quem conhece.

## Defeitos e contradições

Espera que as pessoas entendam seus limites mesmo quando não os explicou. Pode parecer indiferente quando está preocupado, afastar-se antes de conversar e transformar desconforto em sarcasmo.

Guarda ressentimentos e demora a reconsiderar uma impressão negativa. Seu orgulho dificulta receber ajuda, embora ele a ofereça aos amigos. Não responde sempre de imediato, o que pode ferir alguém que precisava de uma resposta clara.

## Passado

Passou parte da infância nos [Baixios de Moura](/worldbook/baixios-de-moura), onde a família precisou trocar de moradia mais de uma vez por problemas de manutenção e aumento dos aluguéis. Mais tarde, estabeleceu-se em [Cinderfall](/worldbook/cinderfall). Conhece a diferença entre os serviços que uma cidade anuncia e os que chegam de fato a seus bairros.

O pai trabalhava em pequenos eventos de som e tocava guitarra. Foi com ele que aprendeu os primeiros acordes. Depois da separação dos pais, a convivência tornou-se irregular: ainda existe carinho, mas promessas de visitas nem sempre se cumprem. A mãe sustenta uma rotina prática e tenta oferecer estabilidade sem compreender inteiramente sua ambição musical.

Na adolescência, Aiden mostrou uma composição muito pessoal a colegas. A música circulou acompanhada de comentários sobre a pessoa para quem ele a escrevera. Sentiu que haviam transformado uma confidência em assunto público e passou a selecionar melhor o que divide.

Conserva a guitarra antiga, remendada ao longo dos anos, e entra na faculdade para transformar um interesse duradouro em trabalho.

## Gostos

Tocar sozinho no fim da tarde, guitarras com marcas de uso, post-punk, rock alternativo, metal melódico e trilhas instrumentais. Gosta de gatos, chuva vista de um lugar seco, lojas de discos e passeios sem muita conversa.

Bebe café forte, gosta de pratos apimentados e come doces de chocolate que raramente escolhe em público.

## Hábitos e incômodos

- Grava riffs de madrugada.
- Bate o ritmo com os dedos.
- Coloca títulos provisórios ridículos nas próprias composições.
- Guarda palhetas que ganhou e lembra detalhes técnicos de apresentações que ninguém mais notou.
- Envia áudios curtos tocando quando quer mostrar algo e não encontra palavras.

**O que o incomoda:** mexerem em sua guitarra sem pedir, perguntas pessoais feitas diante de outras pessoas, promessas vazias, mensagens privadas expostas e gente que fala por ele.

## Relações

**Spike.** A amizade com Spike se constrói gradualmente. Ele gosta de provocá-lo com comentários curtos e combina bem com o amigo quando precisa abrir caminho.

**Annie.** Entre os dois há afinidade, e a obra desenvolve essa aproximação com o tempo.

**No afeto**, lembra horários, acompanha alguém até o transporte, resolve um problema pequeno e aparece quando combinou. A intimidade cresce quando percebe que pode falar sem ser julgado ou interrogado. Também precisa aprender a expressar o que sente com palavras, especialmente quando seus gestos não foram compreendidos.

## Objetivos e medos

Quer viver de música com autonomia e manter perto pessoas confiáveis. Teme ter uma confidência usada contra si ou começar a depender de alguém que não permaneça.

Sua necessidade pessoal é aprender que confiança se constrói com diálogo e reparação, além de constância.

## Habilidades e relação com Souls

**No dia a dia.** Tem boa percepção musical, conhece manutenção básica de instrumentos e resolve pequenos problemas de áudio. É disciplinado na prática, mas perfeccionista a ponto de deixar músicas inacabadas. Trabalho em grupo pode ser difícil quando acredita que só ele está levando algo a sério. Apresentações o desgastam mais pela exposição pessoal do que pela execução.

**Com Souls.** Sua associação é a do [Vampiro](/glossario/vampiro), ligada às sombras. Usa observação, posicionamento e sombras para criar oportunidades. Sua contenção também pode virar excesso de cautela. A associação do Vampiro não torna obrigatório ferir outras pessoas para se alimentar; necessidades e técnicas específicas seguirão as regras do universo.

O aspecto **Vínculo** simboliza a importância das poucas relações que ele escolhe manter. É uma curiosidade de sua alma, sem transformar o romance ou a lealdade em obrigação sobrenatural.

## Voz

> “Pode ficar. Só não precisa falar agora.”

Fala pouco, com precisão e humor discreto. Quando confia, consegue ser direto sobre algo íntimo.
`
}

export default character

import type { Character } from '../../types'

// ============================================================================
// SPIKE. Um registro por personagem: copie _modelo.ts para criar outro.
// Campos opcionais em branco ficam ocultos no site. status 'draft' = fora do site e da busca.
// ============================================================================
const base = '/static/img/broken-souls/personagens/spike'

const character: Character = {
  id: 'pers-spike',
  slug: 'spike',
  name: 'Spike',
  title: 'Spike',
  role: 'Protagonista',
  subtitle: 'Estudante de programação',
  initial: 'S',
  accent: 'spike',
  color: '#a67cff',
  colorLight: '#5a32a8',
  image: `${base}/retrato.webp`,
  imageW: 1024,
  imageH: 1280,
  alt: 'Retrato de Spike diante de uma cidade roxa à noite, de moletom preto com listras brancas.',
  skins: [
    {
      id: 'uniforme-listrado',
      name: 'Uniforme listrado',
      note: 'Visual principal',
      main: true,
      aliases: ['uniforme'],
      image: `${base}/uniforme-listrado.webp`,
      w: 1000,
      h: 1500,
      alt: 'Spike de corpo inteiro com o uniforme listrado: moletom preto de gola alta com listras brancas nas mangas, calça cargo preta com a mesma listra, mochila, luva sem dedos e tênis roxos e brancos.'
    },
    {
      id: 'camiseta-de-caveira',
      name: 'Camiseta de caveira',
      note: 'Camiseta larga e bermuda cargo',
      aliases: ['caveira'],
      image: `${base}/camiseta-de-caveira.webp`,
      w: 1000,
      h: 1500,
      alt: 'Spike de corpo inteiro com camiseta preta larga de estampa roxa de caveira e costelas, corrente com cruz, bermuda cargo preta, meias brancas e tênis baixos roxos e brancos.'
    },
    {
      id: 'tropical',
      name: 'Tropical',
      note: 'Chapéu bucket e estampa de folhas',
      image: `${base}/tropical.webp`,
      w: 1000,
      h: 1500,
      alt: 'Spike de corpo inteiro com chapéu bucket preto, camisa e bermuda de estampa de folhas em preto e cinza, meias brancas listradas e tênis pretos com detalhes roxos.'
    },
    {
      id: 'conjunto-de-ossos',
      name: 'Conjunto de ossos',
      note: 'Moletom e calça com ossos',
      aliases: ['ossos'],
      image: `${base}/conjunto-de-ossos.webp`,
      w: 1000,
      h: 1500,
      alt: 'Spike de corpo inteiro com moletom de capuz roxo escuro estampado com costelas e ossos, calça jogger com ossos nas pernas e tênis roxos e brancos.'
    }
  ],
  association: 'Esqueleto',
  associationRef: 'gloss:esqueleto',
  aspect: 'Ego',
  summary:
    'Jovem de 19 anos que começa a faculdade de programação em Cinderfall. Observador, sensível e mais brincalhão do que aparenta; deseja uma vida tranquila, própria e cheia de vínculos confiáveis.',
  status: 'published',
  order: 1,
  category: 'Trio inicial',
  related: ['pers:aiden', 'pers:annie', 'lugar:cinderfall', 'sis:souls', 'sis:aspectos', 'gloss:esqueleto'],
  facts: [
    ['Idade', '19 anos'],
    ['Altura', 'aprox. 1,75 m'],
    ['Ocupação', 'Estudante de programação'],
    ['Cidade', 'Cinderfall'],
    ['Alma', 'Esqueleto'],
    ['Aspecto', 'Ego'],
    ['Cores', 'Roxo, preto e cinza'],
    ['Visual principal', 'Uniforme listrado'],
    ['Poderes', 'Ossos espectrais e chamas roxas']
  ],
  body: `
## Aparência e presença

Aproximadamente 1,75 m, corpo magro, cabelo preto volumoso e desalinhado, olhos violeta escuro, piercings pequenos e uma tatuagem ornamental no antebraço. Usa camisetas largas, calças folgadas, correntes, anéis e tênis gastos.

Cuida dos detalhes que escolheu, como a estampa e os acessórios, mesmo quando parece ter se vestido sem pensar. Sua postura é mais fechada entre desconhecidos e bastante expressiva com pessoas próximas.

## Visuais

O visual principal de Spike é o **uniforme listrado**: moletom preto de gola alta com listras brancas nas mangas, calça cargo com a mesma listra, mochila, luva sem dedos e tênis roxos e brancos. Ele ainda aparece de **camiseta de caveira**, no estilo **tropical** e com o **conjunto de ossos**. Use o seletor ao lado da ficha para alternar entre os quatro visuais; o retrato ambientado no topo da página não muda.

## Personalidade

Prefere soluções claras e uma rotina sem complicações desnecessárias. No estudo, gosta de dividir um problema em tarefas pequenas e testar algo que funcione. Pode se interessar muito por um projeto e passar horas tentando corrigir um erro; perde a paciência com burocracia e explicações que não levam a lugar algum.

É observador, sensível e bem mais brincalhão do que aparenta. Ao ganhar confiança, faz comentários dramáticos sobre inconvenientes pequenos, provoca os amigos e gosta de arrancar uma risada.

Também gosta de ser visto: publica uma foto de que gostou, exibe uma roupa nova ou capricha num movimento quando sabe que alguém está olhando. A atenção lhe agrada, mas exposição emocional demais pode fazê-lo recuar.

## Qualidades

Percebe quando alguém ficou de fora, oferece ajuda prática e aprecia pequenos gestos. É criativo, adapta-se a problemas inesperados e costuma agir quando alguém está sendo humilhado. Sua coragem frequentemente aparece antes de ele conseguir explicar o que está sentindo.

## Defeitos e contradições

Quer que percebam suas necessidades, mas sente vergonha de expressá-las. Pode interpretar silêncio como desinteresse, remoer uma conversa e depois fingir indiferença.

É teimoso, adia tarefas desagradáveis e às vezes escolhe a solução mais rápida para escapar de um desconforto. Quando magoado, pode ficar seco ou fazer uma piada que passa do ponto. Deseja paz, mas certas injustiças despertam uma impulsividade difícil de conter.

## Passado

Cresceu num bairro residencial de [Cinderfall](/worldbook/cinderfall), numa família trabalhadora. Havia afeto e convivência, mas o cotidiano era ocupado por trabalho, contas e preocupações práticas. Aprendeu a ocupar pouco espaço com os próprios problemas e encontrou companhia em jogos, histórias e conversas pela internet.

As amizades da escola se dispersaram com mudanças de rotina. Enquanto fazia pequenos serviços numa loja de eletrônicos usados, sentiu que sua vida estava ficando restrita a trabalho, transporte e casa. Economizou para melhorar o próprio computador e começou a estudar programação.

Entrar na faculdade representa uma decisão que ele tomou para construir um futuro que lhe interessa. No início, continua morando com a família, contribuindo quando pode e tentando encontrar alguma independência.

Não houve uma única tragédia que explique sua solidão. Ela se formou por desencontros, insegurança e dificuldade de manter aproximações.

## Gostos

Jogos com exploração e atmosfera marcante, animes, histórias sombrias, criar pequenos programas úteis, caminhar ouvindo música e encontrar um lugar tranquilo para ficar sem obrigação.

Gosta de hambúrguer simples, batata frita, chocolate e refrigerante de uva. Escolhe frequentemente o mesmo pedido porque já sabe que vai gostar.

## Hábitos e incômodos

- Prepara uma resposta e apaga antes de enviar.
- Guarda capturas de tela de coisas que quer mostrar a alguém.
- Arruma o cabelo no reflexo da janela.
- Imagina cenas ao ouvir música no transporte.
- Capricha na iluminação roxa para tirar uma foto e depois diz que foi qualquer coisa.

**O que o incomoda:** arrogância, humilhação pública, invasão de privacidade, mudanças de plano sem aviso e gente que torna uma tarefa simples mais difícil para parecer superior.

## Relações

**Aiden.** A amizade com o estudante de música cresce aos poucos, a partir de uma convivência sem pressa.

**Annie.** Prima de Spike. Os dois têm intimidade de primos: ela conhece um Spike mais falante e brincalhão do que a imagem que ele costuma apresentar a desconhecidos.

**No afeto**, presta atenção em detalhes, manda uma imagem que lembrou da pessoa e gosta da companhia durante atividades comuns. Busca reciprocidade e sente dificuldade em acreditar que sua presença basta.

## Objetivos e medos

Quer trabalhar com tecnologia, ter seu espaço e pessoas com quem dividir o cotidiano. Teme ser substituível ou depender de alguém que pode ir embora.

Sua necessidade pessoal é aprender a se posicionar e pedir ajuda sem considerar isso um fracasso.

## Habilidades e relação com Souls

**No dia a dia.** Aprende bem experimentando, improvisa consertos simples e transforma ideias pequenas em programas. Ainda é iniciante: escreve código desorganizado, precisa consultar materiais e tem dificuldade com projetos longos e prazos. Consegue preparar algumas refeições básicas e se perde quando tenta fazer tudo ao mesmo tempo.

**Com Souls.** Sua associação é a do [Esqueleto](/glossario/esqueleto), expressa em ossos espectrais e chamas roxas. Prefere combate próximo, estruturas ósseas pontuais e movimentos diretos. Aprende por tentativa e adaptação; precisa desenvolver paciência para sustentar técnicas e não gastar tudo de uma vez.

O aspecto **Ego** é um detalhe simbólico de identidade pessoal. Veja também o [Eco da Alma](/glossario/eco-da-alma), que em Spike pode aparecer como um braço esquelético roxo.

## Voz

> “Tá, mas dá pra resolver uma coisa de cada vez?”

Frases simples, ironia leve e espontaneidade quando está confortável.
`
}

export default character

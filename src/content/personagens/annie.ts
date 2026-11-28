import type { Character } from '../../types'

// ANNIE (antes chamada Violet; a rota antiga /personagens/violet redireciona para cá).
const base = '/static/img/broken-souls/personagens/annie'

const character: Character = {
  id: 'pers-annie',
  slug: 'annie',
  name: 'Annie',
  title: 'Annie',
  role: 'Trio inicial',
  subtitle: 'Estudante de Linguística',
  initial: 'A',
  accent: 'annie',
  color: '#c58cff',
  colorLight: '#7a2fb8',
  image: `${base}/retrato.webp`,
  imageW: 1024,
  imageH: 1280,
  alt: 'Retrato de Annie sob uma lua rosa, de cabelo rosa curto e moletom preto com listras brancas.',
  skins: [
    {
      id: 'uniforme-listrado',
      name: 'Uniforme listrado',
      note: 'Visual principal e cabelo rosa curto',
      main: true,
      aliases: ['principal'],
      image: `${base}/uniforme-listrado.webp`,
      w: 1001,
      h: 1500,
      alt: 'Annie de corpo inteiro com o uniforme listrado: jaqueta preta com listras brancas, shorts, meia-calça arrastão, luva sem dedos e tênis brancos com detalhes rosa.'
    }
  ],
  association: 'Bruxa',
  associationRef: 'gloss:bruxa',
  aspect: 'Lucidez',
  summary:
    'Jovem de 20 anos, prima de Spike e estudante de Linguística. A cabeça do grupo: inteligente, estudiosa, madura, carinhosa e romântica, com uma inteligência feita também de método e dedicação.',
  status: 'published',
  order: 3,
  category: 'Trio inicial',
  related: ['pers:spike', 'pers:aiden', 'lugar:vale-de-ambar', 'lugar:cinderfall', 'sis:souls', 'sis:aspectos', 'gloss:bruxa'],
  facts: [
    ['Idade', '20 anos'],
    ['Altura', 'aprox. 1,67 m'],
    ['Ocupação', 'Estudante de Linguística'],
    ['Origem', 'Vale de Âmbar'],
    ['Cidade', 'Cinderfall'],
    ['Parentesco', 'Prima de Spike'],
    ['Alma', 'Bruxa'],
    ['Aspecto', 'Lucidez'],
    ['Cores', 'Rosa, magenta, preto e prata'],
    ['Visual principal', 'Uniforme listrado'],
    ['Poderes', 'Sigilos, rituais e preparação']
  ],
  body: `
## Aparência e presença

Aproximadamente 1,67 m, cabelo rosa curto, franja, olhos magenta escuro, argolas, anéis e acessórios prateados. Gosta de tecidos com textura, listras, renda, meias-calças, saias ou calças de cintura alta e calçados marcantes.

Sua feminilidade aparece no cuidado com o que escolhe vestir, no perfume e em detalhes que a fazem sentir-se bem. Mantém um caderno entre os objetos que carrega diariamente.

## Personalidade

É a cabeça do grupo: estudiosa, organizada e capaz de comparar informações antes de aceitar uma explicação. Sua inteligência inclui esforço, método e disposição para revisar uma hipótese. Estuda as próprias manifestações com mais constância do que os rapazes e leva a preparação a sério.

É madura, carinhosa, feminina e romântica. Demonstra interesse pelas pessoas, percebe constrangimentos e tenta conversar antes que uma discussão cresça. Tem humor espirituoso, provoca o primo e gosta de situações bobas que poderia considerar previsíveis num livro. Em dias de descanso, perde bastante tempo escolhendo um filme ou decidindo o que vestir.

## Qualidades

Explica sem humilhar, escuta versões diferentes e mantém registros úteis. É persistente, atenta e firme quando alguém precisa estabelecer um limite. Consegue cuidar de outra pessoa sem exigir uma confidência imediata.

## Defeitos e contradições

Tem dificuldade de delegar porque teme precisar corrigir tudo depois. Pode apresentar uma conclusão cedo demais quando já investiu muito esforço numa hipótese. Ao se preocupar, faz perguntas em sequência e acaba pressionando quem pretendia ajudar.

Tem orgulho intelectual, sente ciúme e às vezes mascara insegurança com uma explicação muito racional. Pode acumular tarefas e depois se irritar por ninguém perceber que está exausta.

## Passado

Cresceu no [Vale de Âmbar](/worldbook/vale-de-ambar) e é filha de uma irmã da mãe de Spike. Os primos se encontravam em férias e reuniões familiares, com períodos de proximidade e de distância.

Uma avó que consertava e encadernava livros lhe ensinou a gostar de anotações, histórias locais e documentos antigos. Ao manifestar sinais da Alma da Bruxa na adolescência, Annie procurou entender o que estava acontecendo por meio de leitura e comparação de experiências. Reuniu materiais de qualidade desigual e aprendeu que um registro antigo também pode estar errado.

Mudou-se para [Cinderfall](/worldbook/cinderfall) para estudar Linguística, com interesse em escrita antiga e preservação de documentos, e conseguiu uma bolsa de apoio num acervo universitário. Mora em uma república com outras estudantes. Sua rotina em outro setor da universidade explica por que a convivência com Spike e Aiden cresce aos poucos.

Já possui alguns conhecimentos sobre Souls, mas pouca experiência em situações realmente perigosas.

## Gostos

Livros anotados, escrita à mão, línguas, histórias locais, vitrines de papelaria, romances, filmes de mistério e organizar pequenas saídas. Gosta de chá, café com leite, doces de frutas vermelhas e cuidar de plantas. Tem uma pequena coleção de objetos bonitos sem utilidade prática que tenta acomodar na escrivaninha.

## Hábitos e incômodos

- Usa cores diferentes nas anotações.
- Empresta livros com marcadores escolhidos para a pessoa.
- Deixa lembretes para si em lugares visíveis.
- Revisa uma conversa enquanto arruma a bolsa.
- Assiste a romances previsíveis e fica contrariada quando alguém interrompe a cena que estava esperando.

**O que a incomoda:** ser subestimada pela aparência, interromperem suas explicações, tratarem seu esforço como talento sem trabalho e presumirem que ela vai assumir todas as responsabilidades.

## Relações

**Spike.** Os dois têm intimidade de primos, e ela provoca o primo com humor espirituoso.

**Aiden.** Entre os dois há afinidade, e a obra desenvolve essa aproximação com o tempo.

**No afeto**, oferece atenção, contato físico quando bem-vindo e palavras explícitas de carinho. É feminina também por prazer próprio, com gosto por romance e beleza. Deseja reciprocidade e pessoas que tenham interesse em cuidar dela. Quando precisa, sabe dizer que não está disponível.

## Objetivos e medos

Quer trabalhar com línguas e preservação de registros, formar uma compreensão confiável dos Souls e construir uma vida afetiva estável. Teme cometer um erro que machuque alguém e perder valor quando não consegue resolver um problema.

Sua necessidade pessoal é dividir responsabilidades e aceitar ajuda sem assumir o controle de tudo.

## Habilidades e relação com Souls

**No dia a dia.** Pesquisa, compara fontes, aprende padrões de escrita e prepara apresentações claras. Reconhece melhor estruturas e possibilidades de rituais, mas precisa de tempo para interpretar um registro novo. Pode planejar algo elegante que se torna difícil de executar sob pressão. O improviso de Spike às vezes resolve uma dificuldade que ela não havia previsto.

**Com Souls.** Sua associação é a da [Bruxa](/glossario/bruxa): utiliza sigilos, estudo e preparação. É boa em reconhecer padrões e criar condições para uma técnica funcionar. Sua vantagem diminui quando não há tempo ou informações suficientes.

O aspecto **Lucidez** não lhe dá respostas infalíveis: é um símbolo ligado ao interesse por compreender.

## Voz

> “Me conta direito. Depois a gente decide o que fazer.”

Acolhedora e clara, com firmeza quando necessário.
`
}

export default character

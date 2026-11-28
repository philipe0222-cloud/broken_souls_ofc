import type { GlossEntry } from '../types'

// ============================================================================
// GLOSSÁRIO. Cada termo ganha página própria em /glossario/[slug].
// - "aliases": sinônimos e variações que também viram link nos textos.
// - "url": artigo completo (ex.: /sistemas/souls). Se omitido, o link vai para a
//   página do próprio termo.
// - Lugares do Worldbook entram automaticamente na vinculação de termos.
// ============================================================================

export const glossary: GlossEntry[] = [
  {
    id: 'gloss-souls',
    slug: 'souls',
    term: 'Souls',
    kind: 'Sistema',
    title: 'Souls',
    aliases: [],
    caseSensitive: false,
    url: '/sistemas/souls',
    summary:
      'A energia espiritual, e o sistema que a organiza, usada por quem nasce com predisposição. Não é o mesmo que “alma”.',
    status: 'published',
    related: ['gloss:alma', 'gloss:associacao', 'gloss:patente'],
    body: `
Souls é a **energia espiritual** usada por quem nasce com predisposição, e também o nome do sistema que organiza o que ela permite fazer. O domínio básico fortalece golpes, resistência, agilidade e proteção espiritual.

Não confunda com [alma](/glossario/alma): a alma é o conceito espiritual de uma pessoa; Souls é a energia e o sistema.
`
  },
  {
    id: 'gloss-alma',
    slug: 'alma',
    term: 'Alma',
    kind: 'Conceito',
    title: 'Alma',
    aliases: ['almas'],
    url: '/sistemas/souls#alma-e-souls-qual-a-diferenca',
    summary:
      'O conceito espiritual de uma pessoa: aquilo que a torna quem ela é. Diferente de Souls, que é a energia e o sistema.',
    status: 'published',
    related: ['gloss:souls', 'gloss:aspecto'],
    body: `
A alma é o conceito espiritual de uma pessoa. Toda pessoa tem uma; nem toda pessoa nasce com predisposição para usar [Souls](/glossario/souls).

Expressões como “Alma do Esqueleto” descrevem a natureza sobrenatural com a qual alguém nasce compatível, ou seja, sua [associação](/glossario/associacao).
`
  },
  {
    id: 'gloss-associacao',
    slug: 'associacao',
    term: 'Associação',
    kind: 'Sistema',
    title: 'Associação',
    aliases: ['associações', 'associacao', 'associacoes'],
    url: '/sistemas/associacao',
    summary:
      'A natureza sobrenatural com a qual a pessoa nasce compatível. Determinada no nascimento.',
    status: 'published',
    related: ['gloss:esqueleto', 'gloss:vampiro', 'gloss:bruxa', 'gloss:lobisomem'],
    body: `
A associação é a natureza sobrenatural com a qual a pessoa nasce compatível. É determinada no nascimento; o treinamento desenvolve a aptidão existente, sem trocar a natureza.
`
  },
  {
    id: 'gloss-esqueleto',
    slug: 'esqueleto',
    term: 'Esqueleto',
    kind: 'Associação',
    title: 'Esqueleto',
    aliases: ['Alma do Esqueleto'],
    url: '/glossario/esqueleto',
    summary: 'Associação de Spike, expressa em ossos espectrais e chamas roxas.',
    status: 'published',
    related: ['pers:spike', 'gloss:associacao', 'gloss:eco-da-alma'],
    body: `
A associação do Esqueleto é a de [Spike](/personagens/spike). Manifesta-se em **ossos espectrais** e **chamas roxas**, com combate próximo e estruturas ósseas pontuais.

Veja [Associação sobrenatural](/sistemas/associacao).
`
  },
  {
    id: 'gloss-vampiro',
    slug: 'vampiro',
    term: 'Vampiro',
    kind: 'Associação',
    title: 'Vampiro',
    aliases: ['Alma do Vampiro'],
    url: '/glossario/vampiro',
    summary: 'Associação de Aiden, ligada às sombras. Não obriga ninguém a ferir outras pessoas.',
    status: 'published',
    related: ['pers:aiden', 'gloss:associacao'],
    body: `
A associação do Vampiro é a de [Aiden](/personagens/aiden), ligada às **sombras**.

Ela não torna obrigatório ferir outras pessoas para se alimentar; necessidades e técnicas específicas seguirão as regras do universo.
`
  },
  {
    id: 'gloss-bruxa',
    slug: 'bruxa',
    term: 'Bruxa',
    kind: 'Associação',
    title: 'Bruxa',
    aliases: ['Alma da Bruxa'],
    url: '/glossario/bruxa',
    summary: 'Associação de Annie, que usa sigilos, rituais e preparação.',
    status: 'published',
    related: ['pers:annie', 'gloss:associacao'],
    body: `
A associação da Bruxa é a de [Annie](/personagens/annie). Trabalha com **sigilos, rituais e preparação**, e se beneficia de estudo e de informação.
`
  },
  {
    id: 'gloss-lobisomem',
    slug: 'lobisomem',
    term: 'Lobisomem',
    kind: 'Associação',
    title: 'Lobisomem',
    aliases: ['Alma do Lobisomem'],
    url: '/glossario/lobisomem',
    summary: 'Uma das naturezas sobrenaturais que existem no universo. Ainda não apresentada em detalhes.',
    status: 'published',
    related: ['gloss:associacao'],
    body: `
O Lobisomem é uma das naturezas sobrenaturais conhecidas do universo, ao lado do [Esqueleto](/glossario/esqueleto), do [Vampiro](/glossario/vampiro) e da [Bruxa](/glossario/bruxa). Detalhes ainda não foram divulgados.
`
  },
  {
    id: 'gloss-patente',
    slug: 'patente',
    term: 'Patente',
    kind: 'Sistema',
    title: 'Patente',
    aliases: ['patentes'],
    url: '/sistemas/patentes',
    summary: 'Nível de manifestação e controle de Souls, de E a SS, descoberto em registros sobrenaturais.',
    status: 'published',
    related: ['gloss:sentido-oculto', 'gloss:sentido-supremo', 'gloss:cavaleiros'],
    body: `
As patentes vão de **E** a **SS** e foram descobertas em registros sobrenaturais. Patente não desbloqueia sentidos automaticamente.
`
  },
  {
    id: 'gloss-sentido-oculto',
    slug: 'sentido-oculto',
    term: 'Sentido Oculto',
    kind: 'Técnica',
    title: 'Sentido Oculto',
    aliases: [],
    url: '/sistemas/sentido-oculto',
    summary:
      'Percepção mais profunda da energia vital: presenças, rastros e alterações de fluxo. Não lê pensamentos.',
    status: 'published',
    related: ['gloss:patente', 'gloss:sentido-supremo'],
    body: `
Percepção mais profunda da energia vital. Permite perceber presenças, rastros e alterações de fluxo, com limites de alcance, atenção e precisão. **Não lê pensamentos.**
`
  },
  {
    id: 'gloss-sentido-supremo',
    slug: 'sentido-supremo',
    term: 'Sentido Supremo',
    kind: 'Técnica',
    title: 'Sentido Supremo',
    aliases: [],
    url: '/sistemas/sentido-supremo',
    summary: 'Exterioriza a aura da associação como extensão das técnicas.',
    status: 'published',
    related: ['gloss:eco-da-alma', 'gloss:forma-plena', 'gloss:patente'],
    body: `
Exterioriza a aura da associação como extensão das técnicas. Sua forma visível é o [Eco da Alma](/glossario/eco-da-alma). É requisito da [Forma Plena](/glossario/forma-plena).
`
  },
  {
    id: 'gloss-eco-da-alma',
    slug: 'eco-da-alma',
    term: 'Eco da Alma',
    kind: 'Técnica',
    title: 'Eco da Alma',
    aliases: [],
    url: '/sistemas/sentido-supremo#eco-da-alma',
    summary:
      'Extensão visível do Sentido Supremo. O de Spike pode aparecer como um braço esquelético roxo que acompanha o soco.',
    status: 'published',
    related: ['gloss:sentido-supremo', 'pers:spike'],
    body: `
O Eco da Alma de [Spike](/personagens/spike) pode aparecer como um braço esquelético roxo que acompanha o soco e amplia seu impacto. Consome energia adicional, responde ao usuário e pode ser defendido.
`
  },
  {
    id: 'gloss-forma-plena',
    slug: 'forma-plena',
    term: 'Forma Plena',
    kind: 'Técnica',
    title: 'Forma Plena',
    aliases: [],
    url: '/sistemas/forma-plena',
    summary:
      'Manifestação temporária e mais completa da associação no corpo e na aura. Provoca grande desgaste.',
    status: 'published',
    related: ['gloss:sentido-supremo', 'gloss:patente'],
    body: `
Exige preparo e o [Sentido Supremo](/glossario/sentido-supremo). Provoca grande desgaste e deixa a capacidade reduzida depois. Permanece no limite humano S.
`
  },
  {
    id: 'gloss-aspecto',
    slug: 'aspecto',
    term: 'Aspecto',
    kind: 'Conceito',
    title: 'Aspecto',
    aliases: ['aspectos'],
    url: '/sistemas/aspectos',
    summary: 'Detalhe simbólico da alma, sem efeito obrigatório no caráter ou na progressão.',
    status: 'published',
    related: ['gloss:alma', 'pers:spike', 'pers:aiden', 'pers:annie'],
    body: `
Spike: Ego. Aiden: Vínculo. Annie: Lucidez. Aspectos são detalhes simbólicos e não obrigam ninguém a agir de determinada forma.
`
  },
  {
    id: 'gloss-dd',
    slug: 'demons-of-the-dusk',
    term: 'Demons of the Dusk',
    kind: 'Organização',
    title: 'Demons of the Dusk',
    aliases: ['DD'],
    caseSensitive: true,
    url: '/dd',
    summary: 'Equipe ligada a questões sobrenaturais, com a qual o trio desenvolve vínculos.',
    status: 'published',
    related: ['dd'],
    body: `
Equipe ligada a questões sobrenaturais. Spike, Aiden e Annie constroem vínculos com ela ao longo da história. Veja a página [Demons of the Dusk](/dd).
`
  },
  {
    id: 'gloss-cavaleiros',
    slug: 'cavaleiros',
    term: 'Cavaleiros',
    kind: 'Conceito',
    title: 'Cavaleiros',
    aliases: [],
    url: '/glossario/cavaleiros',
    summary: 'Ao lado das divindades sobrenaturais, detêm a patente SS. Mais detalhes ainda não foram divulgados.',
    status: 'published',
    related: ['gloss:patente'],
    body: `
A patente **SS** é exclusiva dos Cavaleiros e das divindades sobrenaturais. Esta é a única informação pública por enquanto.
`
  }
]

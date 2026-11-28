import type { Article } from '../types'

// ============================================================================
// SOULS E REGRAS: artigos interligados do sistema de Souls.
// Texto em Markdown simples (## vira seção + índice; tabelas com |).
// Termos do glossário viram links automaticamente (primeira ocorrência por seção).
// ============================================================================

export const systems: Article[] = [
  {
    id: 'sis-souls',
    slug: 'souls',
    title: 'O que são Souls',
    kicker: 'Fundamentos',
    summary:
      'Souls é a energia espiritual usada por quem nasce com predisposição. Seu domínio básico fortalece golpes, resistência, agilidade e proteção espiritual.',
    status: 'published',
    order: 1,
    category: 'Fundamentos',
    related: ['sis:associacao', 'sis:regras', 'sis:patentes', 'gloss:alma', 'gloss:souls'],
    body: `
## Em poucas palavras

Souls é a energia espiritual usada por quem nasce com predisposição. É também o nome do sistema que organiza o que essa energia permite fazer.

O domínio básico de Souls fortalece golpes, resistência, agilidade e proteção espiritual. Quem consegue manifestá-la nasce com essa aptidão, e o treinamento desenvolve o que já existe.

## Alma e Souls: qual a diferença?

Os dois termos aparecem juntos, mas não significam a mesma coisa.

| Termo | O que é | Exemplo |
|---|---|---|
| **Alma** | O conceito espiritual de uma pessoa: aquilo que a torna quem ela é. | “A alma de Spike.” |
| **Souls** | A energia e o sistema de regras que permitem manifestar o espiritual. | “Spike usa Souls para reforçar o soco.” |

Toda pessoa tem uma alma. Nem toda pessoa nasce com predisposição para usar Souls.

## O que o domínio básico permite

- **Golpes** mais fortes.
- **Resistência** maior a impactos.
- **Agilidade** ampliada.
- **Proteção espiritual** contra manifestações.

## Onde aprofundar

- Como a natureza de cada pessoa é definida: [Associação sobrenatural](/sistemas/associacao).
- O que limita o uso: [Regras e limitações](/sistemas/regras).
- Os níveis de domínio: [Patentes](/sistemas/patentes).
- Percepção e técnicas avançadas: [Sentido Oculto](/sistemas/sentido-oculto), [Sentido Supremo e Eco da Alma](/sistemas/sentido-supremo) e [Forma Plena](/sistemas/forma-plena).
- Detalhes simbólicos: [Aspectos](/sistemas/aspectos).
`
  },
  {
    id: 'sis-associacao',
    slug: 'associacao',
    title: 'Associação sobrenatural',
    kicker: 'Fundamentos',
    summary:
      'A natureza sobrenatural com a qual a pessoa nasce compatível. É determinada no nascimento; o treinamento desenvolve a aptidão existente.',
    status: 'published',
    order: 2,
    category: 'Fundamentos',
    related: ['sis:souls', 'sis:aspectos', 'gloss:esqueleto', 'gloss:vampiro', 'gloss:bruxa', 'gloss:lobisomem'],
    body: `
## O que é

A associação é a natureza sobrenatural com a qual a pessoa nasce compatível. Ela é determinada no nascimento.

O treinamento desenvolve a aptidão que já existe.

## Associações conhecidas

| Associação | Exemplo na obra | Observação |
|---|---|---|
| [Esqueleto](/glossario/esqueleto) | Spike | Ossos espectrais e chamas roxas. |
| [Vampiro](/glossario/vampiro) | Aiden | Ligada às sombras. |
| [Bruxa](/glossario/bruxa) | Annie | Sigilos, rituais e preparação. |
| [Lobisomem](/glossario/lobisomem) | Ainda não apresentado | Existe como natureza no universo. |

Existem outras naturezas além das listadas; elas serão apresentadas com o tempo.

## Associação não é destino moral

Cada associação traz um estilo, não uma obrigação. Por exemplo, a associação do Vampiro não torna obrigatório ferir outras pessoas para se alimentar. Necessidades e técnicas específicas seguirão as regras do universo.

## Relação com os aspectos

Cada pessoa também tem um [aspecto](/sistemas/aspectos): um detalhe simbólico que acompanha a alma, sem efeito obrigatório.
`
  },
  {
    id: 'sis-regras',
    slug: 'regras',
    title: 'Regras e limitações',
    kicker: 'Fundamentos',
    summary:
      'A reserva de Souls é limitada, e o corpo suporta apenas certa intensidade de liberação. Ataque, defesa, movimento e percepção disputam energia e atenção.',
    status: 'published',
    order: 3,
    category: 'Fundamentos',
    related: ['sis:souls', 'sis:patentes', 'sis:forma-plena'],
    body: `
## Reserva limitada

A reserva de Souls é limitada, e o corpo suporta apenas certa intensidade de liberação. Mais energia nem sempre significa mais resultado.

## O que disputa energia

Ataque, defesa, movimento e percepção disputam energia e atenção ao mesmo tempo. Quem concentra tudo num golpe tem menos para se proteger.

## Desgaste e lesões

Excesso causa desgaste e pode provocar lesões. Reforço espiritual não equivale a cura automática: recuperar exige descanso.

## O que aumenta o custo

- **Distância:** manifestações mais longe custam mais.
- **Duração:** quanto mais tempo mantidas, mais gastam.
- **Complexidade:** técnicas elaboradas pedem mais energia.

## O que ajuda

Concentração, experiência, terreno e trabalho de equipe fazem diferença. O trabalho em equipe conta tanto quanto a energia de cada um.

## Exemplo simples

*Exemplo ilustrativo:* quem usa quase toda a reserva num único golpe forte fica com pouca energia para defesa e movimento. Por isso o treino inclui aprender a dosar.
`
  },
  {
    id: 'sis-patentes',
    slug: 'patentes',
    title: 'Patentes',
    kicker: 'Níveis',
    summary:
      'As patentes foram descobertas em registros sobrenaturais e vão de E a SS. Medem a manifestação e o controle de Souls.',
    status: 'published',
    order: 4,
    category: 'Níveis',
    related: ['sis:souls', 'sis:sentido-oculto', 'sis:sentido-supremo', 'sis:forma-plena'],
    body: `
## O que são

As patentes foram descobertas em registros sobrenaturais. Elas descrevem níveis de manifestação e de controle de Souls, de E até SS.

## Tabela de patentes

| Patente | Descrição |
|---|---|
| **E** | Manifestação básica. |
| **D** | Base mais forte e controle mínimo. |
| **C** | Controle mediano. |
| **B** | Controle avançado e diversas aplicações. |
| **A** | Muito rara, para usuários excepcionais. |
| **S** | Ápice humano. |
| **SS** | Exclusiva dos Cavaleiros e das divindades sobrenaturais. |

## Patente e sentidos

Patente não desbloqueia sentidos automaticamente. Em geral:

- O [Sentido Oculto](/sistemas/sentido-oculto) pode começar entre C e B.
- O [Sentido Supremo](/sistemas/sentido-supremo) é excepcional em A e encontra domínio mais completo em S.

## O que ainda não está definido

A patente atual de cada personagem não é divulgada neste site.
`
  },
  {
    id: 'sis-sentido-oculto',
    slug: 'sentido-oculto',
    title: 'Sentido Oculto',
    kicker: 'Técnicas avançadas',
    summary:
      'Percepção mais profunda da energia vital e manejo mais preciso. Permite perceber presenças, rastros e alterações de fluxo, com limites. Não lê pensamentos.',
    status: 'published',
    order: 5,
    category: 'Técnicas avançadas',
    related: ['sis:patentes', 'sis:sentido-supremo', 'gloss:sentido-oculto'],
    body: `
## O que é

O Sentido Oculto é uma percepção mais profunda da energia vital, com manejo mais preciso de Souls.

## O que permite

- Perceber **presenças**.
- Seguir **rastros**.
- Notar **alterações de fluxo**.

## Limites

O alcance, a atenção e a precisão têm limites.

O Sentido Oculto **não lê pensamentos**.

## Quando surge

Pode começar entre as patentes C e B, mas a [patente](/sistemas/patentes) não o desbloqueia automaticamente.
`
  },
  {
    id: 'sis-sentido-supremo',
    slug: 'sentido-supremo',
    title: 'Sentido Supremo e Eco da Alma',
    kicker: 'Técnicas avançadas',
    summary:
      'O Sentido Supremo exterioriza a aura da associação como extensão das técnicas. O Eco da Alma é sua forma visível.',
    status: 'published',
    order: 6,
    category: 'Técnicas avançadas',
    related: ['sis:sentido-oculto', 'sis:forma-plena', 'sis:patentes', 'pers:spike'],
    body: `
## Sentido Supremo

O Sentido Supremo exterioriza a aura da associação como extensão das técnicas. É um passo além da percepção: a aura passa a agir.

## Eco da Alma

O Eco da Alma é a forma visível dessa extensão. O Eco da Alma de [Spike](/personagens/spike) pode aparecer como um braço esquelético roxo que acompanha o soco e amplia seu impacto.

## Como funciona

- Consome **energia adicional**.
- **Responde ao usuário**.
- **Pode ser defendido**: não é um golpe garantido.

## Em que patente aparece

O Sentido Supremo é excepcional em A e encontra domínio mais completo em S. Patente não o desbloqueia automaticamente.

## Relação com outras técnicas

O Sentido Supremo é requisito para a [Forma Plena](/sistemas/forma-plena).
`
  },
  {
    id: 'sis-forma-plena',
    slug: 'forma-plena',
    title: 'Forma Plena',
    kicker: 'Técnicas avançadas',
    summary:
      'Manifestação temporária mais completa da associação no corpo e na aura. Exige preparo e o Sentido Supremo, e provoca grande desgaste.',
    status: 'published',
    order: 7,
    category: 'Técnicas avançadas',
    related: ['sis:sentido-supremo', 'sis:regras', 'sis:patentes'],
    body: `
## O que é

A Forma Plena é a manifestação temporária e mais completa da associação no corpo e na aura.

## Requisitos

- Preparo.
- O [Sentido Supremo](/sistemas/sentido-supremo).

## Custo

Provoca grande desgaste e deixa a capacidade reduzida após o uso. Veja também as [regras e limitações](/sistemas/regras).

## O que faz

Aprimora capacidades já desenvolvidas. Não ultrapassa o limite humano S.
`
  },
  {
    id: 'sis-aspectos',
    slug: 'aspectos',
    title: 'Aspectos',
    kicker: 'Simbolismo',
    summary:
      'Detalhes simbólicos da alma, sem efeito obrigatório no caráter ou na progressão.',
    status: 'published',
    order: 8,
    category: 'Simbolismo',
    related: ['sis:associacao', 'pers:spike', 'pers:aiden', 'pers:annie', 'gloss:aspecto'],
    body: `
## O que são

Aspectos são detalhes simbólicos da alma. Não impõem efeito obrigatório no caráter nem na progressão: são curiosidades que ajudam a ler a pessoa.

## Aspectos conhecidos

| Personagem | Aspecto | Leitura |
|---|---|---|
| [Spike](/personagens/spike) | Ego | Detalhe simbólico de identidade pessoal. |
| [Aiden](/personagens/aiden) | Vínculo | Simboliza a importância das poucas relações que ele escolhe manter. |
| [Annie](/personagens/annie) | Lucidez | Símbolo ligado ao interesse por compreender; não dá respostas infalíveis. |

## O que o aspecto não é

O aspecto não obriga ninguém a agir de determinada forma. O Vínculo de Aiden não transforma romance ou lealdade em obrigação sobrenatural, e a Lucidez de Annie não a torna infalível.
`
  }
]

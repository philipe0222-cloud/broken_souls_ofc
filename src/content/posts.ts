import type { Post } from '../types'

// ============================================================================
// NOVIDADES: anúncios editoriais do autor (não é publicidade).
// Categorias: 'Capítulos' | 'Avisos' | 'Artes' | 'Universo'
// "date" só deve ser preenchida quando houver data real de publicação.
// "featured: true" destaca a postagem na página inicial.
// ============================================================================

export const posts: Post[] = [
  {
    id: 'post-boas-vindas',
    slug: 'boas-vindas',
    title: 'Boas-vindas ao site de Broken Souls',
    category: 'Avisos',
    summary:
      'Este é o portal oficial de Broken Souls, ainda em construção. Conheça a obra, os personagens e o universo enquanto o primeiro capítulo é preparado.',
    status: 'published',
    featured: true,
    order: 1,
    related: ['obra', 'pers:spike', 'sis:souls'],
    body: `
Bem-vindo ao portal oficial de **Broken Souls**.

O projeto está em desenvolvimento. Por enquanto, você pode conhecer [a obra](/obra), os três protagonistas ([Spike](/personagens/spike), [Aiden](/personagens/aiden) e [Annie](/personagens/annie)), os lugares do [Worldbook](/worldbook) e as regras de [Souls](/sistemas/souls).

## O que já existe

- Apresentação da obra e dos temas.
- Fichas completas dos protagonistas.
- Worldbook com regiões e cidades.
- Artigos sobre Souls, patentes e técnicas.
- Glossário e busca.

## E os capítulos?

O primeiro capítulo está em preparação. Quando houver novidade, ela será anunciada aqui, sem datas antecipadas.

## Sobre este site

Preferências de leitura, favoritos e progresso ficam salvos apenas no seu navegador. Não é preciso criar conta.
`
  }
]

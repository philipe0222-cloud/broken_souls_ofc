import type { Character } from '../../types'

// ============================================================================
// MODELO DE PERSONAGEM. Copie este arquivo para um nome sem "_" (ex.: maria.ts).
// Arquivos que começam com "_" não são publicados. Campos opcionais vazios ficam ocultos.
// Rascunho (status: 'draft') não aparece no índice, na busca nem tem ficha pública.
// Artes: coloque em public/static/img/broken-souls/personagens/<slug>/
// ============================================================================
const base = '/static/img/broken-souls/personagens/slug-do-personagem'

const character: Character = {
  id: 'pers-slug',
  slug: 'slug-do-personagem',
  name: 'Nome',
  title: 'Nome',
  role: 'Papel público',          // papel_publico
  subtitle: '',                    // linha curta sob o nome (opcional)
  initial: 'N',
  accent: 'slug-do-personagem',
  color: '#aa83ff',                // cor_destaque (tema escuro)
  colorLight: '#5a32a8',           // cor_destaque (tema claro, mais escura)
  image: `${base}/retrato.webp`,   // foto_principal
  imageW: 1024,
  imageH: 1280,
  alt: 'Retrato de Nome',          // alt_principal
  skins: [                         // visuais (seletor aparece se houver mais de um)
    { id: 'principal', name: 'Visual principal', main: true, image: `${base}/principal.webp`, w: 1000, h: 1500, alt: 'Nome com o visual principal' }
  ],
  // association: '',              // alma (opcional)
  // associationRef: '',           // ex.: 'gloss:esqueleto' (opcional)
  // aspect: '',                   // aspecto (opcional)
  // rank: '',                     // patente (opcional)
  // equipment: '',                // equipamento (opcional)
  // gallery: [{ image: `${base}/extra.webp`, caption: 'Legenda', alt: 'Descrição' }],
  summary: 'Resumo curto.',
  status: 'draft',                 // 'published' publica
  order: 99,
  category: 'Outros',
  related: [],                     // links_relacionados: 'pers:slug', 'lugar:slug', 'sis:slug', 'gloss:slug'
  facts: [],
  body: `
## Biografia

Texto público.
`
}

export default character

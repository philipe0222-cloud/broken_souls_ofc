export type Status = 'published' | 'draft'

/** Campos comuns a todo conteúdo editável. */
export interface Entry {
  id: string
  slug: string
  title: string
  summary: string
  body?: string
  category?: string
  status: Status
  image?: string
  alt?: string
  order?: number
  date?: string
  /** Conteúdo sensível (spoiler): a página abre com aviso e ação consciente. */
  sensitive?: boolean
  spoilerNote?: string
  /** Só é publicado (servido) a partir desta data ISO. Antes disso a rota responde 404. */
  publishAt?: string
  /** Referências cruzadas: "tipo:slug" (pers:, lugar:, sis:, gloss:, dd, post:) */
  related?: string[]
}

export type Accent = string

/** Variante visual (roupa) de um personagem. A skin com `main: true` é o visual principal. */
export interface Skin {
  id: string
  name: string
  /** Frase curta exibida sob o nome da skin. */
  note?: string
  image: string
  alt: string
  main?: boolean
  /** Outros ids aceitos em ?skin= (links antigos). */
  aliases?: string[]
  /** Dimensões reais da imagem (reservam espaço e evitam salto de layout). */
  w?: number
  h?: number
}

export interface Character extends Entry {
  name: string
  /** Papel público (ex.: Protagonista, Trio inicial, Antagonista). */
  role: string
  /** Linha curta sob o nome (opcional). */
  subtitle?: string
  /** Visuais de corpo inteiro (PNG/WebP transparente). Seletor aparece se houver mais de um. */
  skins?: Skin[]
  /** Alma (opcional; oculta quando vazia). */
  association?: string
  associationRef?: string
  aspect?: string
  /** Patente (opcional). */
  rank?: string
  /** Equipamento (opcional). */
  equipment?: string
  /** Cor de destaque (tema escuro / claro). */
  color?: string
  colorLight?: string
  /** Dimensões do retrato ambientado. */
  imageW?: number
  imageH?: number
  /** Imagens extras (opcional). */
  gallery?: { image: string; caption?: string; alt?: string }[]
  /** Slug usado em data-accent. */
  accent: Accent
  facts: [string, string][]
  initial: string
}

export interface Place extends Entry {
  kind: string
  motif: 'skyline' | 'canal' | 'valley' | 'forest' | 'mountain' | 'mesa'
  location: string
  climate?: string
  map: { x: number; y: number }
  gallery?: { image: string; caption?: string; alt?: string }[]
}

export interface Article extends Entry {
  kicker?: string
}

export interface GlossEntry extends Entry {
  term: string
  aliases?: string[]
  /** Se definido, o termo leva direto a este artigo (ex.: /sistemas/souls). */
  url?: string
  caseSensitive?: boolean
  kind: string
}

export type PostCategory = 'Capítulos' | 'Avisos' | 'Artes' | 'Universo'
export interface Post extends Entry {
  category: PostCategory
  featured?: boolean
}

export interface Chapter extends Entry {
  number: number
  arc?: string
  volume?: string
  kind: 'prosa' | 'ilustrado'
  pages?: { src: string; alt: string }[]
}

export interface MediaItem {
  id: string
  src: string
  title: string
  alt: string
  caption?: string
  provisional?: boolean
  /** 'contain' mostra a arte inteira (retratos de corpo inteiro); padrão recorta em 16:10. */
  fit?: 'cover' | 'contain'
  status: Status
  order?: number
}

export interface DDMember {
  id: string
  slug: string
  name: string
  summary: string
  status: Status
}

export interface Ref {
  ref: string
  title: string
  url: string
  kind: string
  summary: string
  sensitive?: boolean
}

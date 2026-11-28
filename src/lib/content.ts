import { places } from '../content/places'
import { systems } from '../content/systems'
import { glossary } from '../content/glossary'
import { posts } from '../content/posts'
import { ddMembers } from '../content/dd'
import { media } from '../content/media'
import type { Article, Chapter, Character, DDMember, Entry, GlossEntry, MediaItem, Place, Post, Ref } from '../types'
import { parseFrontmatter, plain, renderMarkdown, slugify } from './markdown'
import { buildMatcher, linkify, type Matcher, type Term } from './linkify'

// ---------------------------------------------------------------------------
// Publicação: só o que está "published" (e já na data) é servido.
// ---------------------------------------------------------------------------
export function isLive(e: { status: string; publishAt?: string }): boolean {
  if (e.status !== 'published') return false
  if (e.publishAt && new Date(e.publishAt).getTime() > Date.now()) return false
  return true
}
const byOrder = <T extends { order?: number }>(a: T, b: T) => (a.order ?? 999) - (b.order ?? 999)

// Personagens: um arquivo por registro em src/content/personagens (arquivos com "_" são ignorados).
const characterFiles = import.meta.glob('../content/personagens/[!_]*.ts', { eager: true }) as Record<string, { default: Character }>
const characters: Character[] = Object.values(characterFiles).map((m) => m.default)

/** Slugs antigos que redirecionam para a ficha atual. */
export const characterRedirects: Record<string, string> = { violet: 'annie' }

export const getCharacters = (): Character[] => characters.filter(isLive).sort(byOrder)
export const getPlaces = (): Place[] => places.filter(isLive).sort(byOrder)
export const getSystems = (): Article[] => systems.filter(isLive).sort(byOrder)
export const getGlossary = (): GlossEntry[] =>
  glossary.filter(isLive).sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'))
export const getMedia = (): MediaItem[] => media.filter((m) => m.status === 'published').sort(byOrder)
export const getDDMembers = (): DDMember[] => ddMembers.filter((m) => m.status === 'published')

export function getPosts(): Post[] {
  return posts
    .filter(isLive)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '') || byOrder(a, b))
}

// ---------------------------------------------------------------------------
// Capítulos: arquivos Markdown em /content/capitulos (arquivos iniciados por "_" são ignorados).
// ---------------------------------------------------------------------------
const chapterFiles = import.meta.glob('/content/capitulos/[!_]*.md', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>

function loadChapters(): Chapter[] {
  const list: Chapter[] = []
  for (const [path, raw] of Object.entries(chapterFiles)) {
    const { data, body } = parseFrontmatter(raw)
    const file = path.split('/').pop()!.replace(/\.md$/, '')
    const number = Number(data.number ?? file.match(/^\d+/)?.[0] ?? 0)
    const kind = data.kind === 'ilustrado' ? 'ilustrado' : 'prosa'
    const pages = Array.isArray(data.pages)
      ? data.pages.map((l: string) => {
          const [src, alt] = l.split('|').map((s) => s.trim())
          return { src, alt: alt || 'Página ilustrada do capítulo' }
        })
      : undefined
    list.push({
      id: data.id || `cap-${file}`,
      slug: data.slug || slugify(file.replace(/^\d+-?/, '')) || `capitulo-${number}`,
      title: data.title || `Capítulo ${number}`,
      summary: data.summary || '',
      body,
      status: data.status === 'published' ? 'published' : 'draft',
      number,
      arc: data.arc || undefined,
      volume: data.volume || undefined,
      kind,
      pages,
      date: data.date || undefined,
      publishAt: data.publishAt || undefined,
      sensitive: data.sensitive === 'true',
      spoilerNote: data.spoilerNote || undefined,
      image: data.image || undefined,
      alt: data.alt || undefined,
      related: Array.isArray(data.related) ? data.related : undefined
    })
  }
  return list
}
const allChapters = loadChapters()
export const getChapters = (): Chapter[] =>
  allChapters.filter(isLive).sort((a, b) => a.number - b.number)

// ---------------------------------------------------------------------------
// Referências cruzadas e rotas reais
// ---------------------------------------------------------------------------
export const urls = {
  personagem: (s: string) => `/personagens/${s}`,
  lugar: (s: string) => `/worldbook/${s}`,
  sistema: (s: string) => `/sistemas/${s}`,
  glossario: (s: string) => `/glossario/${s}`,
  post: (s: string) => `/novidades/${s}`,
  capitulo: (s: string) => `/capitulos/${s}`
}

export function getRefs(): Record<string, Ref> {
  const r: Record<string, Ref> = {}
  const add = (key: string, e: Entry, title: string, url: string, kind: string) => {
    r[key] = { ref: key, title, url, kind, summary: e.summary, sensitive: e.sensitive }
  }
  for (const c of getCharacters()) add(`pers:${c.slug}`, c, c.name, urls.personagem(c.slug), 'Personagem')
  for (const p of getPlaces()) add(`lugar:${p.slug}`, p, p.title, urls.lugar(p.slug), p.kind)
  for (const s of getSystems()) add(`sis:${s.slug}`, s, s.title, urls.sistema(s.slug), 'Souls e regras')
  for (const g of getGlossary()) add(`gloss:${g.slug}`, g, g.term, g.url ?? urls.glossario(g.slug), g.kind)
  for (const p of getPosts()) add(`post:${p.slug}`, p, p.title, urls.post(p.slug), 'Novidade')
  for (const c of getChapters())
    add(`cap:${c.slug}`, c, `Cap. ${c.number} · ${c.title}`, urls.capitulo(c.slug), 'Capítulo')
  r['dd'] = {
    ref: 'dd',
    title: 'Demons of the Dusk',
    url: '/dd',
    kind: 'Organização',
    summary: 'Equipe ligada a questões sobrenaturais, com a qual o trio desenvolve vínculos.'
  }
  r['obra'] = { ref: 'obra', title: 'A obra', url: '/obra', kind: 'Apresentação', summary: 'Sinopse, temas e ambientação.' }
  return r
}

export function resolveRelated(e: { related?: string[] }, selfRef?: string): Ref[] {
  const refs = getRefs()
  return (e.related ?? []).filter((k) => k !== selfRef && refs[k]).map((k) => refs[k])
}

// ---------------------------------------------------------------------------
// Vinculação de termos
// ---------------------------------------------------------------------------
let matcherCache: Matcher | null = null
export function getTerms(): Term[] {
  const terms: Term[] = []
  for (const g of getGlossary()) {
    if (g.kind === 'Lugar') continue
    const own = urls.glossario(g.slug)
    terms.push({
      id: g.slug,
      patterns: [g.term, ...(g.aliases ?? [])],
      url: g.url ?? own,
      urls: [own],
      caseSensitive: g.caseSensitive
    })
  }
  for (const p of getPlaces())
    terms.push({ id: `lugar-${p.slug}`, patterns: [p.title], url: urls.lugar(p.slug), urls: [] })
  return terms
}
export function matcher(): Matcher {
  return (matcherCache ??= buildMatcher(getTerms()))
}

/** Renderiza Markdown e vincula termos (nunca em links, títulos ou na própria página). */
export function renderRich(md: string, currentUrl: string) {
  const { html, toc } = renderMarkdown(md)
  return { html: linkify(html, matcher(), currentUrl), toc }
}

/** Resumo/preview para termos (usado pelas prévias). */
export function termIndex() {
  const out: Record<string, { term: string; kind: string; summary: string; url: string }> = {}
  const note = 'Conteúdo sensível. Abra o artigo para ver o aviso.'
  for (const g of getGlossary())
    out[g.slug] = { term: g.term, kind: g.kind, summary: g.sensitive ? note : g.summary, url: g.url ?? urls.glossario(g.slug) }
  for (const p of getPlaces())
    out[`lugar-${p.slug}`] = { term: p.title, kind: p.kind, summary: p.sensitive ? note : p.summary, url: urls.lugar(p.slug) }
  return out
}

// ---------------------------------------------------------------------------
// Busca global (personagens, lugares, regras, glossário, novidades, capítulos publicados)
// Rascunhos nunca entram. Conteúdo sensível só aparece pelo título, sem resumo.
// ---------------------------------------------------------------------------
export interface SearchDoc {
  title: string
  url: string
  kind: string
  text: string
  summary: string
  sensitive?: boolean
  weight: number
}
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function buildSearchDocs(): SearchDoc[] {
  const docs: SearchDoc[] = []
  const push = (e: Entry & { name?: string }, title: string, url: string, kind: string, extra = '', weight = 1) =>
    docs.push({
      title,
      url,
      kind,
      summary: e.sensitive ? '' : e.summary,
      sensitive: e.sensitive,
      weight,
      text: fold([title, extra, e.sensitive ? '' : e.summary, e.sensitive ? '' : plain(e.body ?? '')].join(' '))
    })
  for (const c of getCharacters())
    push(c, c.name, urls.personagem(c.slug), 'Personagem', [c.association, c.aspect, c.role, c.subtitle, c.rank, c.equipment, c.category].filter(Boolean).join(' '), 3)
  for (const p of getPlaces()) push(p, p.title, urls.lugar(p.slug), p.kind, `${p.location} ${p.category ?? ''}`, 2.5)
  for (const s of getSystems()) push(s, s.title, urls.sistema(s.slug), 'Souls e regras', '', 2.5)
  for (const g of getGlossary())
    push(g, g.term, g.url ?? urls.glossario(g.slug), `Glossário · ${g.kind}`, (g.aliases ?? []).join(' '), 2.5)
  for (const p of getPosts()) push(p, p.title, urls.post(p.slug), `Novidade · ${p.category}`, '', 1.5)
  for (const c of getChapters())
    push(c, `Cap. ${c.number} · ${c.title}`, urls.capitulo(c.slug), 'Capítulo', c.arc ?? '', 2)
  docs.push({
    title: 'Demons of the Dusk',
    url: '/dd',
    kind: 'Organização',
    summary: 'Equipe ligada a questões sobrenaturais.',
    weight: 2.5,
    text: fold('Demons of the Dusk DD equipe sobrenatural')
  })
  docs.push({
    title: 'A obra',
    url: '/obra',
    kind: 'Apresentação',
    summary: 'Sinopse, temas e ambientação.',
    weight: 2,
    text: fold('A obra sinopse temas ambientação fantasia urbana Broken Souls')
  })
  return docs
}

export function search(q: string, limit = 30): SearchDoc[] {
  const terms = fold(q).split(/\s+/).filter((t) => t.length > 0)
  if (!terms.length) return []
  const res: { d: SearchDoc; score: number }[] = []
  for (const d of buildSearchDocs()) {
    let score = 0
    const t = fold(d.title)
    let ok = true
    for (const term of terms) {
      const inTitle = t.includes(term)
      const inText = d.text.includes(term)
      if (!inTitle && !inText) {
        ok = false
        break
      }
      score += inTitle ? (t.startsWith(term) ? 10 : 6) : 1
    }
    if (ok) res.push({ d, score: score * d.weight })
  }
  return res
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.d)
}

export const groupBy = <T,>(list: T[], key: (t: T) => string) => {
  const m = new Map<string, T[]>()
  for (const i of list) {
    const k = key(i)
    m.set(k, [...(m.get(k) ?? []), i])
  }
  return m
}

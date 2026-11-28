// Vincula termos cadastrados (glossário + lugares) a rotas reais.
// Regras: opera só em nós de texto (nunca dentro de links, títulos, summary, code),
// vincula apenas a primeira ocorrência de cada termo por seção (## ) e nunca na própria página.
// Links explícitos já escritos no texto contam como "já vinculado" naquela seção.

export interface Term {
  id: string
  patterns: string[]
  url: string
  /** Outras rotas do mesmo termo (ex.: página própria no glossário). */
  urls?: string[]
  caseSensitive?: boolean
}

const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'summary', 'button', 'code', 'script', 'style', 'th'])
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const base = (u: string) => u.split('#')[0]

export interface Matcher {
  re: RegExp
  byPattern: Map<string, Term>
  byUrl: Map<string, Term[]>
}

export function buildMatcher(terms: Term[]): Matcher {
  const byPattern = new Map<string, Term>()
  const byUrl = new Map<string, Term[]>()
  for (const t of terms) {
    for (const p of t.patterns) byPattern.set(p.toLowerCase(), t)
    for (const u of [t.url, ...(t.urls ?? [])]) {
      const k = base(u)
      byUrl.set(k, [...(byUrl.get(k) ?? []), t])
    }
  }
  const all = [...byPattern.keys()].sort((a, b) => b.length - a.length).map(reEsc)
  const re = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${all.join('|')})(?![\\p{L}\\p{N}_])`, 'giu')
  return { re, byPattern, byUrl }
}

export function linkify(html: string, matcher: Matcher, currentUrl: string): string {
  const here = base(currentUrl)
  const parts = html.split(/(<[^>]+>)/)
  let depth: string[] = []
  let seen = new Set<string>()
  const out: string[] = []

  for (const part of parts) {
    if (part.startsWith('<')) {
      const tag = part.match(/^<\/?\s*([a-zA-Z0-9]+)/)
      if (tag) {
        const name = tag[1].toLowerCase()
        const closing = part.startsWith('</')
        if (!closing && name === 'h2') seen = new Set()
        if (!closing && name === 'a') {
          const href = part.match(/href="([^"]*)"/)?.[1]
          // Só um link explícito para a página do termo (sem #âncora) conta como vinculado.
          const hit = href ? matcher.byUrl.get(base(href)) : undefined
          if (hit && href && !href.includes('#')) for (const t of hit) seen.add(t.id)
        }
        if (SKIP.has(name)) {
          if (closing) {
            const idx = depth.lastIndexOf(name)
            if (idx >= 0) depth = depth.slice(0, idx)
          } else if (!part.endsWith('/>')) depth.push(name)
        }
      }
      out.push(part)
      continue
    }
    if (depth.length || !part.trim()) {
      out.push(part)
      continue
    }
    const re = new RegExp(matcher.re.source, matcher.re.flags)
    let last = 0
    let res = ''
    let m: RegExpExecArray | null
    while ((m = re.exec(part))) {
      const text = m[0]
      const term = matcher.byPattern.get(text.toLowerCase())
      if (!term) continue
      if (term.caseSensitive && !term.patterns.includes(text)) continue
      const own = [term.url, ...(term.urls ?? [])].map(base)
      if (own.includes(here) || seen.has(term.id)) continue
      // "Broken Souls" é o nome da obra, não o termo.
      if (term.id === 'souls' && /broken\s$/i.test(part.slice(Math.max(0, m.index - 8), m.index))) continue
      seen.add(term.id)
      res += part.slice(last, m.index)
      res += `<a class="wiki" href="${term.url}" data-wk="${term.id}">${text}</a>`
      last = m.index + text.length
    }
    out.push(res + part.slice(last))
  }
  return out.join('')
}

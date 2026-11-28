// Mini-Markdown do site: simples, seguro (escapa HTML) e suficiente para o conteúdo editorial.
// Suporta: ## / ### títulos, parágrafos, listas, > citação, tabelas, ---, **negrito**, *itálico*,
// [texto](/link) e contêineres  ::: spoiler Aviso ... :::   /   ::: nota Título ... :::

export interface TocItem {
  id: string
  label: string
}

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const safeUrl = (u: string) => /^(\/|#|https?:\/\/|mailto:)/i.test(u)

export function inline(src: string): string {
  let s = esc(src)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, u) =>
    safeUrl(u) ? `<a href="${u}">${t}</a>` : t
  )
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
  return s
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())
}

function renderBlocks(lines: string[], toc: TocItem[] | null, used: Set<string>): string {
  const out: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    const cont = line.match(/^:::\s*(spoiler|nota)\s*(.*)$/i)
    if (cont) {
      const kind = cont[1].toLowerCase()
      const title = cont[2].trim()
      const inner: string[] = []
      i++
      let depth = 1
      while (i < lines.length) {
        if (/^:::\s*\w+/.test(lines[i])) depth++
        else if (/^:::\s*$/.test(lines[i])) {
          depth--
          if (depth === 0) break
        }
        inner.push(lines[i])
        i++
      }
      i++
      const html = renderBlocks(inner, null, used)
      if (kind === 'spoiler') {
        out.push(
          `<details class="spoiler"><summary><span class="tag tag-warn">Conteúdo sensível</span> ${inline(
            title || 'Esta seção pode revelar acontecimentos da história.'
          )}</summary><div class="spoiler-body">${html}</div></details>`
        )
      } else {
        out.push(
          `<aside class="callout">${title ? `<strong class="callout-title">${inline(title)}</strong>` : ''}${html}</aside>`
        )
      }
      continue
    }

    const h = line.match(/^(#{2,3})\s+(.*)$/)
    if (h) {
      const level = h[1].length
      const label = h[2].trim()
      let id = slugify(label) || 'secao'
      let n = 2
      while (used.has(id)) id = `${slugify(label)}-${n++}`
      used.add(id)
      if (level === 2 && toc) toc.push({ id, label })
      out.push(
        `<h${level} id="${id}"><a class="anchor" href="#${id}" aria-label="Link para a seção ${esc(label)}">#</a>${inline(label)}</h${level}>`
      )
      i++
      continue
    }

    if (/^---+\s*$/.test(line)) {
      out.push('<div class="orn" aria-hidden="true"><span></span><i></i><span></span></div>')
      i++
      continue
    }

    if (line.startsWith('>')) {
      const q: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) {
        q.push(lines[i].replace(/^>\s?/, ''))
        i++
      }
      out.push(`<blockquote>${q.map((l) => `<p>${inline(l)}</p>`).join('')}</blockquote>`)
      continue
    }

    if (/^\|/.test(line) && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const head = splitRow(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && /^\|/.test(lines[i])) {
        rows.push(splitRow(lines[i]))
        i++
      }
      out.push(
        `<div class="table-wrap" role="region" tabindex="0" aria-label="Tabela"><table><thead><tr>${head
          .map((c) => `<th scope="col">${inline(c)}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c, k) => (k === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      )
      continue
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''))
        i++
      }
      out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`)
      continue
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''))
        i++
      }
      out.push(`<ol>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`)
      continue
    }

    const p: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,3}\s|:::|>|---+\s*$|[-*]\s+|\d+\.\s+|\|)/.test(lines[i])
    ) {
      p.push(lines[i].trim())
      i++
    }
    if (p.length) out.push(`<p>${inline(p.join(' '))}</p>`)
    else i++
  }
  return out.join('\n')
}

export function renderMarkdown(src: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = []
  const html = renderBlocks(src.replace(/\r\n/g, '\n').split('\n'), toc, new Set())
  return { html, toc }
}

/** Frontmatter simples: chave: valor, e listas com "- item". */
export function parseFrontmatter(raw: string): { data: Record<string, any>; body: string } {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) return { data: {}, body: raw }
  const data: Record<string, any> = {}
  let key = ''
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue
    const li = line.match(/^\s+-\s+(.*)$/)
    if (li && key) {
      if (!Array.isArray(data[key])) data[key] = []
      data[key].push(li[1].trim())
      continue
    }
    const kv = line.match(/^([\w-]+):\s*(.*)$/)
    if (kv) {
      key = kv[1]
      const v = kv[2].trim().replace(/^["']|["']$/g, '')
      data[key] = v === '' ? [] : v
    }
  }
  return { data, body: m[2] }
}

export const plain = (md: string) =>
  md
    .replace(/^:::.*$/gm, ' ')
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*|>`_-]{1,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

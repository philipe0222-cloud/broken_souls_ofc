import { Breadcrumb, BackLink, Ico } from './Layout'
import { getRefs } from '../lib/content'
import type { Character, Skin } from '../types'

// ---------------------------------------------------------------------------
// Peças reutilizáveis da área de personagens: um único modelo de card e de ficha,
// alimentados pelo registro de cada personagem (src/content/personagens/*.ts).
// Campos opcionais em branco (alma, aspecto, patente, equipamento) ficam ocultos.
// ---------------------------------------------------------------------------

const HEX = /^#[0-9a-f]{3,8}$/i

/** Variáveis de cor do personagem (tema escuro e claro) aplicadas por estilo inline. */
export const chStyle = (c: Character): string | undefined =>
  c.color && HEX.test(c.color)
    ? `--c-dark:${c.color};--c-light:${c.colorLight && HEX.test(c.colorLight) ? c.colorLight : c.color}`
    : undefined

export const skinOf = (c: Character, id?: string): Skin | undefined => {
  const list = c.skins ?? []
  return (
    (id ? list.find((k) => k.id === id || k.aliases?.includes(id)) : undefined) ??
    list.find((k) => k.main) ??
    list[0]
  )
}

/** Dados exibidos como etiquetas (só os preenchidos). */
export function chipsOf(c: Character): { label: string; value: string; href?: string }[] {
  const refs = getRefs()
  const out: { label: string; value: string; href?: string }[] = []
  if (c.association) out.push({ label: 'Alma', value: c.association, href: c.associationRef ? refs[c.associationRef]?.url : undefined })
  if (c.aspect) out.push({ label: 'Aspecto', value: c.aspect })
  if (c.rank) out.push({ label: 'Patente', value: c.rank })
  if (c.equipment) out.push({ label: 'Equipamento', value: c.equipment })
  return out
}

// ---------------------------------------------------------------------------
// CARD (índice, início): retrato ambientado + nome sobreposto + dados
// ---------------------------------------------------------------------------
export const CharCard = ({ c, n, eager }: { c: Character; n?: number; eager?: boolean }) => {
  const chips = chipsOf(c).filter((x) => x.label === 'Alma' || x.label === 'Aspecto' || x.label === 'Patente')
  const visuals = c.skins?.length ?? 0
  return (
    <a class="cc ch" href={`/personagens/${c.slug}`} data-accent={c.accent} style={chStyle(c)}>
      <span class="cc-media">
        {c.image ? (
          <img
            src={c.image}
            alt={c.alt ?? `Retrato de ${c.name}`}
            width={c.imageW}
            height={c.imageH}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <span class="cc-ph" aria-hidden="true">{c.initial}</span>
        )}
        <span class="cc-role">{c.role}</span>
        {n ? <span class="cc-no" aria-hidden="true">{String(n).padStart(2, '0')}</span> : null}
      </span>
      <span class="cc-body">
        <h3 class="cc-name">{c.name}</h3>
        {c.subtitle ? <span class="cc-sub">{c.subtitle}</span> : null}
        {chips.length || visuals > 1 ? (
          <span class="cc-chips">
            {chips.map((x) => (
              <span class="chip-info"><b>{x.label}</b>{x.value}</span>
            ))}
            {visuals > 1 ? <span class="chip-info chip-vis"><b>Visuais</b>{visuals}</span> : null}
          </span>
        ) : null}
        <span class="cc-sum">{c.summary}</span>
        <span class="more">Abrir ficha <Ico n="right" size={16} /></span>
      </span>
    </a>
  )
}

// ---------------------------------------------------------------------------
// HERÓI DA FICHA: texto + retrato ambientado (independente do visual escolhido)
// ---------------------------------------------------------------------------
export const ProfileHero = ({ c, actions }: { c: Character; actions?: any }) => {
  const chips = chipsOf(c)
  return (
    <header class="pf-hero ch on-dark" style={`${chStyle(c) ?? ''}${c.image ? `;--pf-img:url('${c.image}')` : ''}`}>
      <div class="pf-bg" aria-hidden="true"></div>
      <div class="container pf-grid">
        <div class="pf-text">
          <div class="page-head-top">
            <Breadcrumb items={[{ label: 'Personagens', href: '/personagens' }, { label: c.name }]} />
            <BackLink href="/personagens" />
          </div>
          <p class="kicker">{c.role}</p>
          <h1 class="pf-name">{c.name}</h1>
          {c.subtitle ? <p class="pf-sub">{c.subtitle}</p> : null}
          {chips.length ? (
            <ul class="pf-chips" aria-label="Dados principais">
              {chips.map((x) => (
                <li>
                  <span class="chip-info">
                    <b>{x.label}</b>
                    {x.href ? <a href={x.href}>{x.value}</a> : x.value}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <p class="lead">{c.summary}</p>
          {actions ? <div class="head-actions">{actions}</div> : null}
        </div>
        {c.image ? (
          <figure class="pf-portrait">
            <span class="stage-corner stage-corner-tl" aria-hidden="true"></span>
            <span class="stage-corner stage-corner-br" aria-hidden="true"></span>
            <img src={c.image} alt={c.alt ?? `Retrato de ${c.name}`} width={c.imageW} height={c.imageH} loading="eager" decoding="async" />
          </figure>
        ) : null}
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// PALCO DE VISUAIS: corpo inteiro com object-fit: contain (transparência preservada).
// O seletor só aparece quando há mais de um visual. Sem JavaScript, os botões são
// links (?skin=id); com JavaScript a troca é instantânea.
// ---------------------------------------------------------------------------
export const SkinStage = ({ c, skin }: { c: Character; skin?: string }) => {
  const list = c.skins ?? []
  if (!list.length) return null
  const multi = list.length > 1
  const cur = skinOf(c, skin)!
  const idx = list.indexOf(cur)
  const path = `/personagens/${c.slug}`
  const href = (k: Skin) => (k.main ? path : `${path}?skin=${k.id}`)
  const prev = list[(idx - 1 + list.length) % list.length]
  const next = list[(idx + 1) % list.length]
  return (
    <section class="skin-stage" data-skin-stage data-accent={c.accent} aria-labelledby="skin-label">
      <p class="skin-label" id="skin-label">
        <span>{multi ? 'Visuais' : 'Visual'}</span>
        <b id="skin-count">{multi ? `${idx + 1}/${list.length}` : ''}</b>
      </p>
      <figure class="stage-fig">
        <span class="stage-corner stage-corner-tl" aria-hidden="true"></span>
        <span class="stage-corner stage-corner-br" aria-hidden="true"></span>
        <img
          id="skin-img"
          src={cur.image}
          alt={cur.alt}
          width={cur.w}
          height={cur.h}
          loading="eager"
          decoding="async"
        />
        {multi ? (
          <>
            <a class="stage-nav stage-prev" href={href(prev)} data-step="-1" aria-label="Visual anterior" rel="nofollow">
              <Ico n="left" size={20} />
            </a>
            <a class="stage-nav stage-next" href={href(next)} data-step="1" aria-label="Próximo visual" rel="nofollow">
              <Ico n="right" size={20} />
            </a>
          </>
        ) : null}
        <figcaption class="stage-cap">
          <span class="stage-badge" id="skin-badge" data-main={cur.main ? '1' : '0'}>{cur.main ? 'Visual principal' : 'Visual'}</span>
          <strong id="skin-name">{cur.name}</strong>
        </figcaption>
      </figure>
      {multi ? (
        <div class="skin-list" role="group" aria-labelledby="skin-label" style={`--n:${list.length}`}>
          {list.map((k) => (
            <a
              class="skin-btn"
              href={href(k)}
              data-skin={k.id}
              data-skin-src={k.image}
              data-skin-name={k.name}
              data-skin-alt={k.alt}
              data-skin-main={k.main ? '1' : '0'}
              data-skin-w={k.w}
              data-skin-h={k.h}
              aria-current={k.id === cur.id ? 'true' : undefined}
              aria-label={`${k.name}${k.main ? ' (visual principal)' : ''}`}
            >
              <span class="skin-thumb"><img src={k.image} alt="" width={k.w} height={k.h} loading="lazy" decoding="async" /></span>
              <span class="skin-name-s">{k.name}</span>
              {k.main ? <span class="skin-star" aria-hidden="true">★</span> : null}
            </a>
          ))}
        </div>
      ) : null}
    </section>
  )
}

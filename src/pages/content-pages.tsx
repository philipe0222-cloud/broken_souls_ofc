import { Layout, PageHead, Toc, Prose, Related, FavButton, CopyLink, Art, Orn, EmptyState, Ico, SectionTitle } from '../components/Layout'
import { CharCard, ProfileHero, SkinStage, chStyle } from '../components/Characters'
import { site } from '../content/site'
import { obraBody, faq } from '../content/pages'
import { ddIntro } from '../content/dd'
import {
  getCharacters,
  getPlaces,
  getSystems,
  getGlossary,
  getDDMembers,
  getMedia,
  renderRich,
  resolveRelated,
  groupBy
} from '../lib/content'
import { inline } from '../lib/markdown'
import { GatePage, jsonScript, needsGate } from './shared'
import type { Character, Place, Article, GlossEntry } from '../types'

// ---------------------------------------------------------------------------
// A OBRA
// ---------------------------------------------------------------------------
export function Obra() {
  const { html, toc } = renderRich(obraBody, '/obra')
  return (
    <Layout title="A obra" path="/obra" description="Sinopse, temas e ambientação de Broken Souls.">
      <PageHead
        kicker="Apresentação"
        title="A obra"
        lead="Fantasia urbana com influência de anime, drama pessoal e mistério existencial."
        crumbs={[{ label: 'A obra' }]}
      />
      <main id="conteudo" class="container with-toc">
        <aside class="side"><Toc items={toc} /></aside>
        <article class="article">
          <Prose html={html} />
          <div class="btn-row">
            <a class="btn btn-primary" href="/capitulos">Ver capítulos</a>
            <a class="btn" href="/personagens">Conhecer os personagens</a>
          </div>
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// PERSONAGENS
// ---------------------------------------------------------------------------
export function Personagens() {
  const chars = getCharacters()
  const trio = chars.filter((c) => c.category === 'Trio inicial' || c.category === 'Protagonistas')
  const outros = chars.filter((c) => !trio.includes(c))
  const grupos = [
    { id: 'g-trio', titulo: 'Trio inicial', texto: 'Três jovens que se cruzam em Cinderfall.', lista: trio },
    { id: 'g-outros', titulo: 'Antagonista', texto: 'Quem se coloca no caminho do trio.', lista: outros }
  ].filter((g) => g.lista.length)
  let n = 0
  return (
    <Layout title="Personagens" path="/personagens" description="O elenco de Broken Souls: Spike, Aiden, Annie e Scott.">
      <PageHead
        kicker="Elenco"
        title="Personagens"
        lead="O trio inicial e o antagonista. Cada ficha reúne retrato, visuais de corpo inteiro, personalidade, passado e a conexão com Souls."
        crumbs={[{ label: 'Personagens' }]}
        abertura="/personagens"
      />
      <main id="conteudo" class="container">
        {grupos.map((g) => (
          <section class="cast-group" aria-labelledby={g.id}>
            <div class="cast-head">
              <h2 id={g.id}>{g.titulo}</h2>
              <p>{g.texto}</p>
            </div>
            <ul class="cast-grid" data-count={g.lista.length}>
              {g.lista.map((c) => (
                <li>
                  <CharCard c={c} n={++n} eager={n <= 2} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section class="section tight" aria-labelledby="rel-trio">
          <h2 id="rel-trio" class="h-sm">Como eles se conectam</h2>
          <ul class="bullets">
            <li><strong>Spike e Aiden:</strong> uma amizade que se constrói aos poucos.</li>
            <li><strong>Spike e Annie:</strong> intimidade de primos.</li>
            <li><strong>Aiden e Annie:</strong> afinidade, com desenvolvimento ao longo da obra.</li>
            <li><strong>Scott:</strong> antagonista da história; novas informações serão publicadas conforme forem confirmadas.</li>
          </ul>
        </section>
      </main>
    </Layout>
  )
}

export function PersonagemPage({ c, revealed, skin }: { c: Character; revealed: boolean; skin?: string }) {
  const path = `/personagens/${c.slug}`
  if (needsGate(c, revealed))
    return <GatePage entry={c} path={path} title={c.name} kind="Personagem" back="/personagens" backLabel="Personagens" />
  const { html, toc } = renderRich(c.body ?? '', path)
  const all = getCharacters()
  const idx = all.findIndex((x) => x.slug === c.slug)
  const prev = all[idx - 1]
  const next = all[idx + 1]
  const rel = resolveRelated(c, `pers:${c.slug}`)
  const facts = c.facts.filter(([, v]) => v && v.trim())
  return (
    <Layout title={c.name} path={path} accent={c.accent} accentStyle={chStyle(c)} description={c.summary}>
      <ProfileHero
        c={c}
        actions={
          <>
            <FavButton url={path} title={c.name} kind="Personagem" />
            <CopyLink />
          </>
        }
      />
      <main id="conteudo" class="container char-layout">
        <aside class="char-side">
          {c.skins?.length ? <SkinStage c={c} skin={skin} /> : null}
          {facts.length ? (
            <dl class="facts" aria-label="Ficha rápida">
              {facts.map(([k, v]) => (
                <div>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <Toc items={toc} />
        </aside>
        <article class="article">
          <Prose html={html} />
          {c.gallery?.length ? (
            <section class="pf-gallery" aria-labelledby="pf-gal">
              <h2 id="pf-gal" class="h-sm">Galeria</h2>
              <ul>
                {c.gallery.map((g) => (
                  <li>
                    <figure>
                      <img src={g.image} alt={g.alt ?? g.caption ?? ''} loading="lazy" decoding="async" />
                      {g.caption ? <figcaption>{g.caption}</figcaption> : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <Related items={rel} />
          <nav class="pager" aria-label="Outros personagens">
            {prev ? <a class="pager-prev" href={`/personagens/${prev.slug}`}><small>Anterior</small><strong>{prev.name}</strong></a> : <span></span>}
            {next ? <a class="pager-next" href={`/personagens/${next.slug}`}><small>Próximo</small><strong>{next.name}</strong></a> : <span></span>}
          </nav>
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// WORLDBOOK
// ---------------------------------------------------------------------------
const hasPos = (p: Place) => !!p.map

function SchematicMap({ places }: { places: Place[] }) {
  return (
    <figure class="map" id="mapa">
      <svg viewBox="0 0 100 100" role="group" aria-labelledby="map-t map-d" preserveAspectRatio="xMidYMid meet">
        <title id="map-t">Mapa esquemático do mundo de Broken Souls</title>
        <desc id="map-d">
          Mapa esquemático, sem escala. Serra de Isen ao norte, Planalto Carmesim a nordeste, Mata de Neral a noroeste, Véspera e Vale de Âmbar no interior a oeste e sudoeste, Cinderfall no litoral sul e Baixios de Moura no litoral sudoeste.
        </desc>
        <defs>
          <pattern id="mp" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" stroke="currentColor" stroke-opacity=".08" /></pattern>
        </defs>
        <rect x="1" y="1" width="98" height="98" fill="url(#mp)" stroke="currentColor" stroke-opacity=".25" />
        <path class="sea" d="M1 99V88Q22 80 40 93T70 88Q88 82 99 90V99Z" />
        <g class="rivers" fill="none">
          <path d="M50 20Q52 40 44 56T40 88" />
          <path d="M44 22Q34 42 28 56T20 72" />
          <path d="M56 22Q64 44 62 62T62 82" />
        </g>
        {places.filter(hasPos).map((p) => (
          <a href={`/worldbook/${p.slug}`} class="map-pin" aria-label={`${p.title}: ${p.location}`}>
            <circle cx={p.map.x} cy={p.map.y} r="5" class="pin-halo" />
            <path d={`M${p.map.x} ${p.map.y - 2.600}l.9 1.700 1.700.9-1.700.9-.9 1.700-.9-1.700-1.700-.9 1.700-.9z`} class="pin-star" />
            <text x={p.map.x} y={p.map.y + 9} text-anchor="middle" class="pin-label">{p.title}</text>
          </a>
        ))}
        <text x="50" y="6" text-anchor="middle" class="compass">N</text>
      </svg>
      <figcaption>
        Mapa esquemático, sem escala: posições são aproximadas e não representam distâncias nem fronteiras definitivas.
      </figcaption>
    </figure>
  )
}

export function Worldbook() {
  const places = getPlaces()
  const groups = groupBy(places, (p) => p.category ?? 'Outros')
  const cats = [...groups.keys()]
  return (
    <Layout title="Worldbook" path="/worldbook" description="Regiões, cidades e lugares de Broken Souls.">
      <PageHead
        kicker="Universo"
        title="Worldbook"
        lead="Regiões, cidades e lugares do mundo. Todas pertencem à mesma época: acesso, manutenção e riqueza explicam as diferenças entre elas."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Worldbook' }]}
        back="/universo"
        abertura="/worldbook"
        actions={
          <p class="muted small">O nome do planeta e o ano ainda não foram definidos.</p>
        }
      />
      <main id="conteudo" class="container">
        <section class="section tight" aria-labelledby="mapa-title">
          <h2 id="mapa-title" class="h-sm">Mapa esquemático</h2>
          <SchematicMap places={places} />
        </section>
        <div class="filters" role="group" aria-label="Filtrar por categoria" data-filter-group="cat">
          <button type="button" class="chip is-on" data-filter="*" aria-pressed="true">Todos</button>
          {cats.map((c) => (
            <button type="button" class="chip" data-filter={c} aria-pressed="false">{c}</button>
          ))}
        </div>
        {cats.map((cat) => (
          <section class="section tight" data-cat-section={cat} aria-labelledby={`c-${cat}`}>
            <h2 id={`c-${cat}`} class="h-sm">{cat}</h2>
            <ul class="places-grid">
              {groups.get(cat)!.map((p) => (
                <li data-cat={cat}>
                  <a class="place-card" href={`/worldbook/${p.slug}`}>
                    <Art src={p.image ?? `/static/art/${p.motif}.svg`} alt={p.alt ?? ''} ratio="16/10" />
                    <div class="place-body">
                      <p class="tag">{p.kind}</p>
                      <h3>{p.title}</h3>
                      <p class="loc">{p.location}</p>
                      <p>{p.summary}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  )
}

export function LugarPage({ p, revealed }: { p: Place; revealed: boolean }) {
  const path = `/worldbook/${p.slug}`
  if (needsGate(p, revealed))
    return <GatePage entry={p} path={path} title={p.title} kind={p.kind} back="/worldbook" backLabel="Worldbook" />
  const { html, toc } = renderRich(p.body ?? '', path)
  const rel = resolveRelated(p, `lugar:${p.slug}`)
  const all = getPlaces()
  const idx = all.findIndex((x) => x.slug === p.slug)
  const prev = all[idx - 1]
  const next = all[idx + 1]
  return (
    <Layout title={p.title} path={path} description={p.summary}>
      <PageHead
        kicker={`${p.kind} · ${p.category}`}
        title={p.title}
        lead={p.summary}
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Worldbook', href: '/worldbook' }, { label: p.title }]}
        back="/worldbook"
        actions={
          <>
            <FavButton url={path} title={p.title} kind={p.kind} />
            <CopyLink />
          </>
        }
      />
      <main id="conteudo" class="container with-toc">
        <aside class="side">
          <Art src={p.image ?? `/static/art/${p.motif}.svg`} alt={p.alt ?? ''} ratio="4/3" class="side-art" />
          <dl class="facts">
            <div><dt>Localização</dt><dd>{p.location}</dd></div>
            {p.climate ? <div><dt>Clima e paisagem</dt><dd>{p.climate}</dd></div> : null}
            <div><dt>Categoria</dt><dd>{p.category}</dd></div>
          </dl>
          <Toc items={toc} />
        </aside>
        <article class="article">
          <Prose html={html} />
          {p.gallery?.length ? (
            <section class="pf-gallery" aria-labelledby="place-gallery">
              <h2 id="place-gallery" class="h-sm">Galeria</h2>
              <ul>
                {p.gallery.map((g) => (
                  <li>
                    <figure>
                      <img src={g.image} alt={g.alt ?? g.caption ?? ''} loading="lazy" decoding="async" />
                      {g.caption ? <figcaption>{g.caption}</figcaption> : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <Related items={rel} />
          <nav class="pager" aria-label="Outros lugares">
            {prev ? <a class="pager-prev" href={`/worldbook/${prev.slug}`}><small>Anterior</small><strong>{prev.title}</strong></a> : <span></span>}
            {next ? <a class="pager-next" href={`/worldbook/${next.slug}`}><small>Próximo</small><strong>{next.title}</strong></a> : <span></span>}
          </nav>
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// UNIVERSO (hub) e SISTEMAS (Souls e regras)
// ---------------------------------------------------------------------------
export function Universo() {
  const cards = [
    { href: '/worldbook', t: 'Worldbook', d: 'Regiões, cidades e lugares do mundo, com mapa esquemático.', k: 'Lugares' },
    { href: '/sistemas', t: 'Souls e regras', d: 'Energia espiritual, associações, patentes e técnicas avançadas.', k: 'Sistema' },
    { href: '/glossario', t: 'Glossário', d: 'Termos do universo, de A a Z, com sinônimos e referências.', k: 'Enciclopédia' },
    { href: '/objetos', t: 'Objetos importantes', d: 'Itens que marcam a história.', k: 'Catálogo' },
    { href: '/dd', t: 'Demons of the Dusk', d: 'A equipe ligada a questões sobrenaturais.', k: 'Organização' },
    { href: '/galeria', t: 'Galeria', d: 'Artes e composições da obra.', k: 'Imagens' }
  ]
  return (
    <Layout title="Universo" path="/universo" description="Worldbook, Souls e regras, glossário e Demons of the Dusk.">
      <PageHead kicker="Enciclopédia" title="Universo" lead="Tudo o que já pode ser dito sobre o mundo de Broken Souls." crumbs={[{ label: 'Universo' }]} />
      <main id="conteudo" class="container">
        <ul class="hub-grid">
          {cards.map((c) => (
            <li>
              <a class="hub-card" href={c.href}>
                <p class="tag">{c.k}</p>
                <h2>{c.t}</h2>
                <p>{c.d}</p>
                <span class="more">Abrir <Ico n="right" size={16} /></span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  )
}

export function Sistemas() {
  const list = getSystems()
  const groups = groupBy(list, (s) => s.category ?? 'Outros')
  return (
    <Layout title="Souls e regras" path="/sistemas" description="Souls, associações, patentes, sentidos e Forma Plena.">
      <PageHead
        kicker="Universo"
        title="Souls e regras"
        lead="Artigos interligados sobre a energia espiritual: como funciona, o que a limita e como evolui."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Souls e regras' }]}
        back="/universo"
        abertura="/sistemas"
      />
      <main id="conteudo" class="container">
        <aside class="callout callout-wide">
          <strong class="callout-title">Alma e Souls não são a mesma coisa</strong>
          <p>
            <a href="/glossario/alma">Alma</a> é o conceito espiritual de uma pessoa. <a href="/sistemas/souls">Souls</a> é a energia e o sistema que permitem manifestá-lo.
          </p>
        </aside>
        {[...groups.entries()].map(([cat, items]) => (
          <section class="section tight" aria-labelledby={`s-${cat}`}>
            <h2 id={`s-${cat}`} class="h-sm">{cat}</h2>
            <ul class="article-grid">
              {items.map((a) => (
                <li>
                  <a class="article-card" href={`/sistemas/${a.slug}`}>
                    <p class="tag">{a.kicker}</p>
                    <h3>{a.title}</h3>
                    <p>{a.summary}</p>
                    <span class="more">Ler artigo <Ico n="right" size={16} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section class="section tight">
          <h2 class="h-sm">Patentes em resumo</h2>
          <div class="rank-strip" role="list" aria-label="Patentes de E a SS">
            {[['E', 'Básica'], ['D', 'Base mais forte'], ['C', 'Controle mediano'], ['B', 'Avançado'], ['A', 'Muito rara'], ['S', 'Ápice humano'], ['SS', 'Cavaleiros e divindades']].map(([r, d]) => (
              <a href="/sistemas/patentes" role="listitem" class={`rank rank-${r.toLowerCase()}`}>
                <b>{r}</b>
                <small>{d}</small>
              </a>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  )
}

export function SistemaPage({ a, revealed }: { a: Article; revealed: boolean }) {
  const path = `/sistemas/${a.slug}`
  if (needsGate(a, revealed))
    return <GatePage entry={a} path={path} title={a.title} kind="Souls e regras" back="/sistemas" backLabel="Souls e regras" />
  const { html, toc } = renderRich(a.body ?? '', path)
  const rel = resolveRelated(a, `sis:${a.slug}`)
  const all = getSystems()
  const idx = all.findIndex((x) => x.slug === a.slug)
  const prev = all[idx - 1]
  const next = all[idx + 1]
  return (
    <Layout title={a.title} path={path} description={a.summary}>
      <PageHead
        kicker={a.kicker ?? 'Souls e regras'}
        title={a.title}
        lead={a.summary}
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Souls e regras', href: '/sistemas' }, { label: a.title }]}
        back="/sistemas"
        actions={
          <>
            <FavButton url={path} title={a.title} kind="Souls e regras" />
            <CopyLink />
          </>
        }
      />
      <main id="conteudo" class="container with-toc">
        <aside class="side"><Toc items={toc} /></aside>
        <article class="article">
          <Prose html={html} />
          <Related items={rel} />
          <nav class="pager" aria-label="Outros artigos">
            {prev ? <a class="pager-prev" href={`/sistemas/${prev.slug}`}><small>Anterior</small><strong>{prev.title}</strong></a> : <span></span>}
            {next ? <a class="pager-next" href={`/sistemas/${next.slug}`}><small>Próximo</small><strong>{next.title}</strong></a> : <span></span>}
          </nav>
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// GLOSSÁRIO
// ---------------------------------------------------------------------------
export function Glossario() {
  const list = getGlossary()
  const letters = [...new Set(list.map((g) => g.term[0].toUpperCase()))]
  const kinds = [...new Set(list.map((g) => g.kind))]
  return (
    <Layout title="Glossário" path="/glossario" description="Termos do universo de Broken Souls, de A a Z.">
      <PageHead
        kicker="Enciclopédia"
        title="Glossário"
        lead="Termos do universo em ordem alfabética. Cada verbete tem página própria, sinônimos e referências cruzadas."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Glossário' }]}
        back="/universo"
      />
      <main id="conteudo" class="container">
        <div class="gloss-tools">
          <label class="sr-only" for="gloss-filter">Filtrar glossário</label>
          <input id="gloss-filter" class="input" type="search" placeholder="Filtrar termos…" autocomplete="off" />
          <div class="filters" role="group" aria-label="Filtrar por tipo" data-filter-group="kind">
            <button type="button" class="chip is-on" data-filter="*" aria-pressed="true">Todos</button>
            {kinds.map((k) => (
              <button type="button" class="chip" data-filter={k} aria-pressed="false">{k}</button>
            ))}
          </div>
          <nav class="alpha" aria-label="Ir para a letra">
            {letters.map((l) => (
              <a href={`#letra-${l}`}>{l}</a>
            ))}
          </nav>
        </div>
        <div id="gloss-list">
          {letters.map((l) => (
            <section class="gloss-letter" id={`letra-${l}`} aria-labelledby={`l-${l}`} data-letter>
              <h2 id={`l-${l}`} class="letter">{l}</h2>
              <ul class="gloss-items">
                {list
                  .filter((g) => g.term[0].toUpperCase() === l)
                  .map((g) => (
                    <li data-kind={g.kind} data-text={`${g.term} ${(g.aliases ?? []).join(' ')} ${g.summary}`.toLowerCase()}>
                      <a href={`/glossario/${g.slug}`} class="gloss-item">
                        <strong>{g.term}</strong>
                        <span class="tag">{g.kind}</span>
                        <small>{g.summary}</small>
                        {g.aliases?.length ? <em>também: {g.aliases.join(', ')}</em> : null}
                      </a>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          <p id="gloss-empty" class="muted" hidden>Nenhum termo encontrado.</p>
        </div>
      </main>
    </Layout>
  )
}

export function TermoPage({ g, revealed }: { g: GlossEntry; revealed: boolean }) {
  const path = `/glossario/${g.slug}`
  if (needsGate(g, revealed))
    return <GatePage entry={g} path={path} title={g.term} kind="Glossário" back="/glossario" backLabel="Glossário" />
  const { html } = renderRich(g.body ?? '', path)
  const rel = resolveRelated(g, `gloss:${g.slug}`)
  const full = g.url && g.url !== path ? g.url : null
  return (
    <Layout title={g.term} path={path} description={g.summary}>
      <PageHead
        kicker={`Glossário · ${g.kind}`}
        title={g.term}
        lead={g.summary}
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Glossário', href: '/glossario' }, { label: g.term }]}
        back="/glossario"
        actions={
          <>
            <FavButton url={path} title={g.term} kind="Glossário" />
            <CopyLink />
          </>
        }
      />
      <main id="conteudo" class="container narrow">
        <article class="article">
          {g.aliases?.length ? <p class="muted small">Também aparece como: {g.aliases.join(', ')}.</p> : null}
          <Prose html={html} />
          {full ? (
            <p class="btn-row"><a class="btn btn-primary" href={full}>Ler artigo completo <Ico n="right" size={16} /></a></p>
          ) : null}
          <Related items={rel} title="Veja também" />
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// DEMONS OF THE DUSK
// ---------------------------------------------------------------------------
export function DD() {
  const { html, toc } = renderRich(ddIntro, '/dd')
  const members = getDDMembers()
  return (
    <Layout title="Demons of the Dusk" path="/dd" description="A equipe ligada a questões sobrenaturais em Broken Souls.">
      <PageHead
        kicker="Organização"
        title="Demons of the Dusk"
        lead="A equipe ligada a questões sobrenaturais, com a qual o trio desenvolve vínculos."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Demons of the Dusk' }]}
        back="/universo"
      />
      <main id="conteudo" class="container with-toc">
        <aside class="side"><Toc items={toc} /></aside>
        <article class="article">
          <Prose html={html} />
          <section class="section tight" aria-labelledby="dd-membros">
            <h2 id="dd-membros" class="h-sm">Integrantes</h2>
            {members.length ? (
              <ul class="article-grid">
                {members.map((m) => (
                  <li><div class="article-card"><h3>{m.name}</h3><p>{m.summary}</p></div></li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Integrantes ainda não apresentados" text="Quando a obra revelar membros da equipe, eles aparecerão aqui." />
            )}
          </section>
          <Related items={resolveRelated({ related: ['gloss:patente', 'sis:souls', 'lugar:cinderfall'] })} title="Leia também" />
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// GALERIA
// ---------------------------------------------------------------------------
export function Galeria() {
  const items = getMedia()
  return (
    <Layout title="Galeria" path="/galeria" description="Artes e composições de Broken Souls.">
      <PageHead
        kicker="Imagens"
        title="Galeria"
        lead="Clique ou toque em uma imagem para ampliar."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Galeria' }]}
        back="/universo"
      />
      <main id="conteudo" class="container">
        {items.some((i) => i.provisional) ? (
          <p class="notice">As imagens marcadas como “provisória” (lugares do universo) serão substituídas pelas artes oficiais.</p>
        ) : null}
        {items.length ? (
          <ul class="gallery" id="gallery">
            {items.map((m, i) => (
              <li>
                <button type="button" class={`gal-item${m.fit === 'contain' ? ' gal-contain' : ''}`} data-gal={i} aria-label={`Ampliar: ${m.title}`}>
                  <img src={m.src} alt={m.alt} loading="lazy" decoding="async" />
                  <span class="gal-cap">{m.title}{m.provisional ? ' · provisória' : ''}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="A galeria está vazia" text="As primeiras artes serão exibidas aqui." />
        )}
      </main>
      {jsonScript('bs-gallery', items.map((m) => ({ src: m.src, alt: m.alt, title: m.title, caption: m.caption ?? '' })))}
      <dialog id="lightbox" class="dlg dlg-light" aria-label="Imagem ampliada">
        <div class="lb-bar">
          <span id="lb-title" class="lb-title"></span>
          <div class="lb-nav">
            <button type="button" class="icon-btn" id="lb-prev" aria-label="Imagem anterior"><Ico n="left" /></button>
            <button type="button" class="icon-btn" id="lb-next" aria-label="Próxima imagem"><Ico n="right" /></button>
            <button type="button" class="icon-btn" id="lb-close" aria-label="Fechar"><Ico n="close" /></button>
          </div>
        </div>
        <img id="lb-img" alt="" />
        <p id="lb-cap" class="lb-cap"></p>
      </dialog>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// SOBRE
// ---------------------------------------------------------------------------
export function Sobre() {
  return (
    <Layout title="Sobre" path="/sobre" description="Sobre o site de Broken Souls e perguntas frequentes.">
      <PageHead
        kicker="O site"
        title="Sobre"
        lead="Um portal de leitura e enciclopédia para a obra original BROKEN SOULS."
        crumbs={[{ label: 'Sobre' }]}
      />
      <main id="conteudo" class="container narrow">
        <article class="article">
          <section aria-labelledby="onde-comecar">
            <h2 id="onde-comecar" class="h-md">Onde começar?</h2>
            <ol class="steps">
              <li><a href="/obra"><strong>Leia a apresentação.</strong><span>Sinopse, temas e ambientação.</span></a></li>
              <li><a href="/personagens"><strong>Conheça o elenco.</strong><span>Spike, Aiden e Annie, além do antagonista Scott.</span></a></li>
              <li><a href="/capitulos"><strong>Veja os capítulos.</strong><span>O catálogo mostra o que já está disponível.</span></a></li>
              <li><a href="/sistemas/souls"><strong>Entenda Souls.</strong><span>As regras em linguagem acessível.</span></a></li>
            </ol>
          </section>
          <Orn />
          <section aria-labelledby="faq-title">
            <h2 id="faq-title" class="h-md">Perguntas frequentes</h2>
            <div class="faq">
              {faq.map((f) => (
                <details>
                  <summary>{f.q}</summary>
                  <p dangerouslySetInnerHTML={{ __html: inline(f.a) }} />
                </details>
              ))}
            </div>
          </section>
          <Orn />
          <section aria-labelledby="creditos">
            <h2 id="creditos" class="h-md">Créditos</h2>
            {site.author ? <p>Autoria: {site.author}</p> : null}
            {site.credits.map((c) => (
              <p>{c}</p>
            ))}
          </section>
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// OBJETOS IMPORTANTES (estado vazio discreto até o lote correspondente)
// ---------------------------------------------------------------------------
export function Objetos() {
  return (
    <Layout title="Objetos importantes" path="/objetos" description="Objetos importantes de Broken Souls.">
      <PageHead
        kicker="Universo"
        title="Objetos importantes"
        lead="Itens que marcam a história e as pessoas que os carregam."
        crumbs={[{ label: 'Universo', href: '/universo' }, { label: 'Objetos importantes' }]}
        back="/universo"
        abertura="/objetos"
      />
      <main id="conteudo" class="container narrow">
        <EmptyState title="Nenhum objeto catalogado ainda" text="Os objetos e seus detalhes serão publicados aqui conforme forem confirmados na obra.">
          <div class="btn-row">
            <a class="btn" href="/personagens">Ver personagens</a>
            <a class="btn" href="/universo">Voltar ao universo</a>
          </div>
        </EmptyState>
      </main>
    </Layout>
  )
}

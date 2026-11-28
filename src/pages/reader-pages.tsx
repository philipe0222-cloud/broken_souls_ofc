import { Layout, PageHead, Toc, Prose, Related, FavButton, CopyLink, EmptyState, Ico, Art } from '../components/Layout'
import { getChapters, getPosts, renderRich, resolveRelated, search } from '../lib/content'
import { fmtDate, GatePage, jsonScript, needsGate } from './shared'
import type { Chapter, Post } from '../types'

// ---------------------------------------------------------------------------
// CAPÍTULOS: catálogo
// ---------------------------------------------------------------------------
export function Capitulos() {
  const list = getChapters()
  const arcs = [...new Set(list.map((c) => c.arc).filter(Boolean))] as string[]
  return (
    <Layout title="Capítulos" path="/capitulos" description="Catálogo de capítulos de Broken Souls.">
      <PageHead
        kicker="Leitura"
        title="Capítulos"
        lead="Escolha um capítulo para ler. O progresso é salvo neste navegador."
        crumbs={[{ label: 'Capítulos' }]}
        abertura="/capitulos"
      />
      <main id="conteudo" class="container">
        {list.length === 0 ? (
          <section class="chapters-empty" aria-labelledby="ce-title">
            <EmptyState title="O primeiro capítulo está em preparação." text="Quando houver capítulos publicados, eles aparecerão aqui, com busca, filtros e retomada de leitura.">
              <div class="btn-row">
                <a class="btn btn-primary" href="/obra">Ler a apresentação da obra</a>
                <a class="btn" href="/novidades">Ver novidades</a>
                <a class="btn" href="/personagens">Conhecer os personagens</a>
              </div>
            </EmptyState>
          </section>
        ) : (
          <>
            <div class="chap-tools" role="search" aria-label="Filtrar capítulos">
              <label class="sr-only" for="chap-q">Procurar capítulo</label>
              <input id="chap-q" class="input" type="search" placeholder="Procurar por título ou resumo…" autocomplete="off" />
              <label class="sr-only" for="chap-sort">Ordenar</label>
              <select id="chap-sort" class="input">
                <option value="asc">Do primeiro ao último</option>
                <option value="desc">Do último ao primeiro</option>
              </select>
              <label class="sr-only" for="chap-state">Filtrar por leitura</label>
              <select id="chap-state" class="input">
                <option value="all">Todos</option>
                <option value="unread">Não lidos</option>
                <option value="reading">Em leitura</option>
                <option value="read">Lidos</option>
                <option value="fav">Favoritos</option>
              </select>
              {arcs.length ? (
                <>
                  <label class="sr-only" for="chap-arc">Arco</label>
                  <select id="chap-arc" class="input">
                    <option value="">Todos os arcos</option>
                    {arcs.map((a) => <option value={a}>{a}</option>)}
                  </select>
                </>
              ) : null}
            </div>
            <ol class="chap-list" id="chap-list">
              {list.map((c) => (
                <li class="chap-item" data-slug={c.slug} data-number={c.number} data-arc={c.arc ?? ''} data-text={`${c.title} ${c.summary}`.toLowerCase()}>
                  <details>
                    <summary>
                      <span class="chap-num">{String(c.number).padStart(2, '0')}</span>
                      <span class="chap-main">
                        <strong>{c.title}</strong>
                        <small>
                          {c.arc ? `${c.arc} · ` : ''}
                          {c.date ? fmtDate(c.date) : ''}
                          {c.kind === 'ilustrado' ? ' · páginas ilustradas' : ''}
                        </small>
                      </span>
                      <span class="chap-state" data-state aria-live="polite"></span>
                      <Ico n="chevron" size={18} />
                    </summary>
                    <div class="chap-detail">
                      <p>{c.sensitive ? 'Resumo oculto: capítulo com conteúdo sensível.' : c.summary}</p>
                      <div class="btn-row">
                        <a class="btn btn-primary" href={`/capitulos/${c.slug}`} data-read-link>Ler capítulo</a>
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            <p id="chap-empty" class="muted" hidden>Nenhum capítulo corresponde ao filtro.</p>
          </>
        )}
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// LEITOR
// ---------------------------------------------------------------------------
export function CapituloPage({ c, revealed }: { c: Chapter; revealed: boolean }) {
  const path = `/capitulos/${c.slug}`
  if (needsGate(c, revealed))
    return <GatePage entry={c} path={path} title={`Capítulo ${c.number} · ${c.title}`} kind="Capítulo" back="/capitulos" backLabel="Capítulos" />
  const list = getChapters()
  const idx = list.findIndex((x) => x.slug === c.slug)
  const prev = list[idx - 1]
  const next = list[idx + 1]
  const { html } = c.kind === 'prosa' ? renderRich(c.body ?? '', path) : { html: '' }
  const rel = resolveRelated(c, `cap:${c.slug}`)
  return (
    <Layout title={`Cap. ${c.number} · ${c.title}`} path={path} description={c.sensitive ? undefined : c.summary} bodyClass="is-reader">
      <div class="read-progress" aria-hidden="true"><span id="read-bar"></span></div>
      <header class="reader-head">
        <div class="container narrow">
          <div class="page-head-top">
            <nav class="breadcrumb" aria-label="Trilha de navegação">
              <ol>
                <li><a href="/">Início</a></li>
                <li><a href="/capitulos">Capítulos</a></li>
                <li><span aria-current="page">Capítulo {c.number}</span></li>
              </ol>
            </nav>
            <a class="back" href="/capitulos"><Ico n="left" size={16} /> Índice</a>
          </div>
          <p class="kicker deco-hide">{c.arc ?? 'Capítulo'} {c.number}</p>
          <h1>{c.title}</h1>
          {c.date ? <p class="muted small">{fmtDate(c.date)}</p> : null}
        </div>
      </header>

      <main id="conteudo" class="reader" data-chapter={c.slug} data-chapter-number={c.number} data-chapter-title={c.title} data-kind={c.kind}>
        <div class="container narrow">
          {c.kind === 'prosa' ? (
            <article class="reader-text" id="reader-text">
              <Prose html={html} />
            </article>
          ) : (
            <article class="reader-pages" id="reader-pages" aria-label="Páginas do capítulo">
              {(c.pages ?? []).map((p, i) => (
                <figure class="rp">
                  <button type="button" class="rp-btn" data-zoom={i} aria-label={`Ampliar página ${i + 1}`}>
                    <img src={p.src} alt={p.alt} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                  </button>
                  <figcaption>Página {i + 1} de {(c.pages ?? []).length}</figcaption>
                </figure>
              ))}
            </article>
          )}

          <div class="end-mark" aria-hidden="true">✦</div>
          <div class="reader-actions">
            <button type="button" class="btn" id="mark-read" aria-pressed="false">
              <Ico n="check" size={18} /> <span id="mark-read-label">Marcar como lido</span>
            </button>
            <FavButton url={path} title={`Cap. ${c.number} · ${c.title}`} kind="Capítulo" />
            <CopyLink />
          </div>
          <nav class="pager" aria-label="Navegação entre capítulos">
            {prev ? <a class="pager-prev" href={`/capitulos/${prev.slug}`}><small>Capítulo anterior</small><strong>{prev.number}. {prev.title}</strong></a> : <a class="pager-prev" href="/capitulos"><small>Voltar</small><strong>Índice de capítulos</strong></a>}
            {next ? <a class="pager-next" href={`/capitulos/${next.slug}`} data-next><small>Próximo capítulo</small><strong>{next.number}. {next.title}</strong></a> : <a class="pager-next" href="/capitulos"><small>Fim por enquanto</small><strong>Índice de capítulos</strong></a>}
          </nav>
          <Related items={rel} title="Para consultar" />
        </div>
      </main>

      <div class="reader-bar" id="reader-bar" role="toolbar" aria-label="Controles de leitura">
        <button type="button" class="icon-btn" id="rb-settings" aria-expanded="false" aria-controls="reader-panel" aria-label="Ajustes de leitura"><Ico n="aa" /></button>
        <button type="button" class="icon-btn" id="rb-focus" aria-pressed="false" aria-label="Modo foco"><Ico n="focus" /></button>
        <button type="button" class="icon-btn" id="rb-fav" aria-pressed="false" aria-label="Favoritar capítulo"><Ico n="star" /></button>
        <span class="rb-pct" id="rb-pct" aria-live="off">0%</span>
        <a class="icon-btn" href="/capitulos" aria-label="Índice de capítulos"><Ico n="list" /></a>
      </div>

      <section class="reader-panel" id="reader-panel" aria-label="Ajustes de leitura" hidden>
        <div class="rp-row">
          <span class="rp-label" id="lbl-size">Tamanho do texto</span>
          <div class="stepper" role="group" aria-labelledby="lbl-size">
            <button type="button" class="btn btn-sm" data-rd="size-" aria-label="Diminuir texto">A−</button>
            <output id="out-size">18</output>
            <button type="button" class="btn btn-sm" data-rd="size+" aria-label="Aumentar texto">A+</button>
          </div>
        </div>
        <div class="rp-row">
          <span class="rp-label" id="lbl-font">Fonte</span>
          <div class="seg" role="group" aria-labelledby="lbl-font">
            <button type="button" data-rd-font="serif" aria-pressed="true">Serifada</button>
            <button type="button" data-rd-font="sans" aria-pressed="false">Sem serifa</button>
          </div>
        </div>
        <div class="rp-row">
          <label class="rp-label" for="rd-lh">Entrelinha</label>
          <input id="rd-lh" type="range" min="1.4" max="2.2" step="0.1" value="1.8" />
        </div>
        <div class="rp-row">
          <label class="rp-label" for="rd-width">Largura da coluna</label>
          <input id="rd-width" type="range" min="480" max="860" step="20" value="680" />
        </div>
        <div class="rp-row">
          <span class="rp-label" id="lbl-bg">Fundo de leitura</span>
          <div class="seg" role="group" aria-labelledby="lbl-bg">
            <button type="button" data-rd-bg="auto" aria-pressed="true">Tema</button>
            <button type="button" data-rd-bg="dark" aria-pressed="false">Escuro</button>
            <button type="button" data-rd-bg="light" aria-pressed="false">Claro</button>
            <button type="button" data-rd-bg="sepia" aria-pressed="false">Sépia</button>
          </div>
        </div>
        <p class="hint">Fonte, tamanho, entrelinha e largura valem para texto em prosa. Páginas ilustradas mantêm a proporção e podem ser ampliadas.</p>
      </section>

      {c.kind === 'ilustrado' ? (
        <>
          {jsonScript('bs-pages', (c.pages ?? []).map((p) => ({ src: p.src, alt: p.alt })))}
          <dialog id="lightbox" class="dlg dlg-light" aria-label="Página ampliada">
            <div class="lb-bar">
              <span id="lb-title" class="lb-title"></span>
              <div class="lb-nav">
                <button type="button" class="icon-btn" id="lb-prev" aria-label="Página anterior"><Ico n="left" /></button>
                <button type="button" class="icon-btn" id="lb-next" aria-label="Próxima página"><Ico n="right" /></button>
                <button type="button" class="icon-btn" id="lb-close" aria-label="Fechar"><Ico n="close" /></button>
              </div>
            </div>
            <img id="lb-img" alt="" />
            <p id="lb-cap" class="lb-cap"></p>
          </dialog>
        </>
      ) : null}
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// NOVIDADES
// ---------------------------------------------------------------------------
export function Novidades() {
  const list = getPosts()
  const cats = [...new Set(list.map((p) => p.category))]
  const featured = list.filter((p) => p.featured)
  return (
    <Layout title="Novidades" path="/novidades" description="Avisos do autor, capítulos novos, artes e atualizações do universo.">
      <PageHead
        kicker="Anúncios do autor"
        title="Novidades"
        lead="Capítulos novos, avisos da obra, artes e atualizações do universo."
        crumbs={[{ label: 'Novidades' }]}
        abertura="/novidades"
      />
      <main id="conteudo" class="container">
        {list.length ? (
          <>
            <div class="filters" role="group" aria-label="Filtrar por categoria" data-filter-group="cat">
              <button type="button" class="chip is-on" data-filter="*" aria-pressed="true">Todas</button>
              {cats.map((c) => <button type="button" class="chip" data-filter={c} aria-pressed="false">{c}</button>)}
            </div>
            <ul class="news-list news-wide">
              {list.map((p) => (
                <li data-cat={p.category}>
                  <a class={`news-card${p.featured ? ' is-featured' : ''}`} href={`/novidades/${p.slug}`}>
                    <p class="tag">{p.featured ? 'Destaque · ' : ''}{p.category}{p.date ? ` · ${fmtDate(p.date)}` : ''}</p>
                    <h2>{p.title}</h2>
                    <p>{p.sensitive ? 'Conteúdo sensível.' : p.summary}</p>
                    <span class="more">Ler <Ico n="right" size={16} /></span>
                  </a>
                </li>
              ))}
            </ul>
            <p id="cat-empty" class="muted" hidden>Nenhuma novidade nesta categoria.</p>
          </>
        ) : (
          <EmptyState title="Ainda não há novidades" text="Os avisos do autor aparecerão aqui." />
        )}
      </main>
    </Layout>
  )
}

export function PostPage({ p, revealed }: { p: Post; revealed: boolean }) {
  const path = `/novidades/${p.slug}`
  if (needsGate(p, revealed))
    return <GatePage entry={p} path={path} title={p.title} kind="Novidade" back="/novidades" backLabel="Novidades" />
  const { html, toc } = renderRich(p.body ?? '', path)
  const rel = resolveRelated(p, `post:${p.slug}`)
  return (
    <Layout title={p.title} path={path} description={p.summary}>
      <PageHead
        kicker={`${p.category}${p.date ? ` · ${fmtDate(p.date)}` : ''}`}
        title={p.title}
        lead={p.summary}
        crumbs={[{ label: 'Novidades', href: '/novidades' }, { label: p.title }]}
        back="/novidades"
        actions={<CopyLink />}
      />
      <main id="conteudo" class="container with-toc">
        <aside class="side"><Toc items={toc} /></aside>
        <article class="article">
          {p.image ? <Art src={p.image} alt={p.alt ?? ''} ratio="16/9" /> : null}
          <Prose html={html} />
          <Related items={rel} title="Continue por aqui" />
        </article>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// BUSCA (também funciona sem JavaScript, via ?q=)
// ---------------------------------------------------------------------------
export function Busca({ q }: { q: string }) {
  const results = q ? search(q) : []
  return (
    <Layout title={q ? `Busca: ${q}` : 'Busca'} path="/busca" description="Busca em todo o site." noIndex>
      <PageHead kicker="Busca" title={q ? `Resultados para “${q}”` : 'Buscar no site'} crumbs={[{ label: 'Busca' }]} />
      <main id="conteudo" class="container narrow">
        <form method="get" action="/busca" class="search-field search-page" role="search">
          <Ico n="search" />
          <label class="sr-only" for="q">Termo de busca</label>
          <input id="q" type="search" name="q" value={q} placeholder="Personagens, lugares, regras, glossário…" autocomplete="off" />
          <button class="btn btn-primary" type="submit">Buscar</button>
        </form>
        <p class="hint">Procura em personagens, lugares, Souls e regras, glossário, novidades e capítulos publicados. Rascunhos não aparecem.</p>
        {q ? (
          results.length ? (
            <>
              <p class="muted" aria-live="polite">{results.length} resultado{results.length > 1 ? 's' : ''}.</p>
              <ul class="result-list">
                {results.map((r) => (
                  <li>
                    <a href={r.url} class="result">
                      <span class="tag">{r.kind}</span>
                      <strong>{r.title}</strong>
                      {r.sensitive ? <small>Conteúdo sensível. Abra a página para ver o aviso.</small> : <small>{r.summary}</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState title="Nada encontrado" text="Tente outra palavra ou veja o glossário completo.">
              <div class="btn-row"><a class="btn" href="/glossario">Abrir glossário</a><a class="btn" href="/worldbook">Abrir Worldbook</a></div>
            </EmptyState>
          )
        ) : null}
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// PREFERÊNCIAS
// ---------------------------------------------------------------------------
export function Preferencias() {
  return (
    <Layout title="Preferências" path="/preferencias" description="Tema, leitor e acessibilidade." noIndex>
      <PageHead
        kicker="Leitor"
        title="Preferências"
        lead="Tudo fica salvo apenas neste navegador, sem conta."
        crumbs={[{ label: 'Preferências' }]}
        abertura="/preferencias"
      />
      <main id="conteudo" class="container narrow">
        <form class="prefs" id="prefs-form" onsubmit="return false">
          <fieldset>
            <legend>Tema</legend>
            <div class="radio-row">
              <label class="radio"><input type="radio" name="theme" value="dark" /> <span>Escuro</span></label>
              <label class="radio"><input type="radio" name="theme" value="light" /> <span>Claro</span></label>
              <label class="radio"><input type="radio" name="theme" value="system" /> <span>Usar o tema do dispositivo</span></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Leitor</legend>
            <div class="pref-grid">
              <label class="field">Fonte
                <select id="p-font" class="input"><option value="serif">Serifada</option><option value="sans">Sem serifa</option></select>
              </label>
              <label class="field">Fundo de leitura
                <select id="p-bg" class="input"><option value="auto">Seguir o tema</option><option value="dark">Escuro</option><option value="light">Claro</option><option value="sepia">Sépia</option></select>
              </label>
              <label class="field">Tamanho do texto: <output id="p-size-o"></output> px
                <input id="p-size" type="range" min="15" max="28" step="1" />
              </label>
              <label class="field">Entrelinha: <output id="p-lh-o"></output>
                <input id="p-lh" type="range" min="1.4" max="2.2" step="0.1" />
              </label>
              <label class="field">Largura da coluna: <output id="p-width-o"></output> px
                <input id="p-width" type="range" min="480" max="860" step="20" />
              </label>
            </div>
            <p class="reader-sample" id="reader-sample">
              “Pode ficar. Só não precisa falar agora.” A chuva batia no vidro do transporte elevado, e as luzes frias de Cinderfall passavam devagar.
            </p>
            <p class="hint">Texto de exemplo apenas para pré-visualizar as opções.</p>
          </fieldset>

          <fieldset>
            <legend>Conforto e conteúdo</legend>
            <label class="switch"><input type="checkbox" id="p-motion" /> <span><strong>Reduzir movimento e efeitos</strong><small>Desliga animações, granulação e brilhos.</small></span></label>
            <label class="switch"><input type="checkbox" id="p-spoilers" /> <span><strong>Evitar spoilers</strong><small>Conteúdos sensíveis abrem com aviso e só depois da sua ação.</small></span></label>
          </fieldset>

          <fieldset>
            <legend>Dados neste navegador</legend>
            <p class="hint">Preferências, progresso, capítulos lidos e favoritos ficam salvos aqui, sem envio a servidores. Limpar o histórico do navegador também os apaga.</p>
            <div class="btn-row">
              <button type="button" class="btn" id="reset-prefs">Restaurar preferências</button>
              <button type="button" class="btn btn-danger" id="clear-history">Limpar histórico e favoritos</button>
            </div>
            <p class="hint">“Restaurar preferências” não apaga progresso nem favoritos. “Limpar histórico” não altera suas preferências.</p>
          </fieldset>
        </form>
      </main>
    </Layout>
  )
}

// ---------------------------------------------------------------------------
// MINHA LEITURA
// ---------------------------------------------------------------------------
export function MinhaLeitura() {
  return (
    <Layout title="Minha leitura" path="/minha-leitura" description="Favoritos e histórico de leitura neste navegador." noIndex>
      <PageHead
        kicker="Leitor"
        title="Minha leitura"
        lead="Seus favoritos e seu histórico, reunidos num só lugar."
        crumbs={[{ label: 'Minha leitura' }]}
      />
      <main id="conteudo" class="container">
        <p class="notice">Estes dados ficam salvos somente neste navegador e neste dispositivo. Não há conta nem sincronização.</p>

        <section class="section tight" aria-labelledby="ml-cont">
          <h2 id="ml-cont" class="h-sm">Continuar leitura</h2>
          <div id="ml-continue"></div>
        </section>
        <section class="section tight" aria-labelledby="ml-fav">
          <h2 id="ml-fav" class="h-sm">Favoritos</h2>
          <div id="ml-favs"></div>
        </section>
        <section class="section tight" aria-labelledby="ml-hist">
          <h2 id="ml-hist" class="h-sm">Histórico de capítulos</h2>
          <div id="ml-hist-list"></div>
        </section>
        <div class="btn-row">
          <button type="button" class="btn btn-danger" id="clear-history">Limpar histórico e favoritos</button>
          <a class="btn" href="/preferencias">Preferências</a>
        </div>
      </main>
      {jsonScript('bs-chapters', getChapters().map((c) => ({ slug: c.slug, number: c.number, title: c.title })))}
    </Layout>
  )
}

export function NotFound({ path }: { path: string }) {
  return (
    <Layout title="Página não encontrada" path={path} noIndex>
      <main id="conteudo" class="container narrow">
        <div class="page-head-top" style="padding-top:2rem"><a class="back" href="/" data-back><Ico n="left" size={16} /> Voltar</a></div>
        <EmptyState title="Página não encontrada" text="O endereço pode estar incorreto, ou o conteúdo ainda não foi publicado.">
          <div class="btn-row">
            <a class="btn btn-primary" href="/">Ir para o início</a>
            <a class="btn" href="/busca">Buscar</a>
            <a class="btn" href="/capitulos">Capítulos</a>
          </div>
        </EmptyState>
      </main>
    </Layout>
  )
}

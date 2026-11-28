import { raw } from 'hono/html'
import { nav, site } from '../content/site'
import { aberturas } from '../content/aberturas'
import type { Ref } from '../types'

// ---------------------------------------------------------------------------
// Ícones (SVG inline, sem dependência externa)
// ---------------------------------------------------------------------------
const paths: Record<string, string> = {
  search: 'M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.5 4.5 1.4-1.4-4.5-4.5A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z',
  gear: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.4 5.2-1.7-1a6.9 6.9 0 0 0 0-1.4l1.7-1a.7.7 0 0 0 .2-.9l-1.6-2.8a.7.7 0 0 0-.9-.3l-1.9.8a7 7 0 0 0-1.2-.7l-.3-2a.7.7 0 0 0-.7-.6h-3.2a.7.7 0 0 0-.7.6l-.3 2a7 7 0 0 0-1.2.7l-1.9-.8a.7.7 0 0 0-.9.3L3.4 8.4a.7.7 0 0 0 .2.9l1.7 1a6.9 6.9 0 0 0 0 1.4l-1.7 1a.7.7 0 0 0-.2.9L5 16.4c.2.3.5.4.9.3l1.9-.8c.4.3.8.5 1.2.7l.3 2c0 .3.3.6.7.6h3.2c.4 0 .7-.3.7-.6l.3-2c.4-.2.8-.4 1.2-.7l1.9.8c.4.1.7 0 .9-.3l1.6-2.8a.7.7 0 0 0-.2-.9Z',
  menu: 'M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h16v2H4v-2Z',
  close: 'm6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-1-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.9 3.5l2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4Zm13.5 13.5 2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4ZM3.5 19.1l2.1-2.1 1.4 1.4-2.1 2.1-1.4-1.4ZM17 5.6l2.1-2.1 1.4 1.4-2.1 2.1L17 5.6Z',
  moon: 'M20.7 14.5A8.5 8.5 0 0 1 9.5 3.3a9 9 0 1 0 11.2 11.2Z',
  star: 'M12 2.5 14.8 9l7 .6-5.3 4.6 1.6 6.9L12 17.4l-6.1 3.7 1.6-6.9L2.2 9.600l7-.6L12 2.500Z',
  chevron: 'm6 9 6 6 6-6-1.4-1.4L12 12.200 7.400 7.600 6 9Z',
  left: 'm14 5-7 7 7 7 1.400-1.400L9.800 12l5.600-5.600L14 5Z',
  right: 'm10 5 7 7-7 7-1.400-1.400L14.200 12 8.600 6.400 10 5Z',
  link: 'M10.6 13.400a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1 1.400 1.400 1-1a2 2 0 1 1 2.900 2.900l-3 3a2 2 0 0 1-2.900 0l-1.400 1.400Zm2.800-2.800a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1-1.400-1.400-1 1a2 2 0 1 1-2.900-2.900l3-3a2 2 0 0 1 2.900 0l1.400-1.400Z',
  check: 'm9.500 16.200-4-4L4 13.600l5.500 5.500L20 8.600 18.600 7.200 9.500 16.200Z',
  up: 'm5 15 7-7 7 7-1.400 1.400L12 10.800l-5.600 5.600L5 15Z',
  aa: 'M9 4 3 20h2.200l1.300-3.600h5L12.800 20H15L9 4Zm-1.800 10.600L9 8.800l1.900 5.800H7.200ZM18 9c-2 0-3 1-3.200 2.200l1.600.4c.1-.6.6-1.100 1.600-1.100 1 0 1.500.5 1.500 1.300v.3l-2.200.4c-1.400.3-2.200 1-2.200 2.100 0 1.200.9 2 2.300 2 1 0 1.700-.4 2.100-1v.8H21v-4.700C21 9.900 19.900 9 18 9Zm1.400 4.500c0 .8-.7 1.400-1.600 1.400-.6 0-1-.3-1-.8 0-.5.4-.8 1.100-.9l1.500-.3v.6Z',
  focus: 'M4 4h6v2H6v4H4V4Zm10 0h6v6h-2V6h-4V4ZM4 14h2v4h4v2H4v-6Zm14 0h2v6h-6v-2h4v-4Z',
  list: 'M4 5h2v2H4V5Zm4 0h12v2H8V5ZM4 11h2v2H4v-2Zm4 0h12v2H8v-2ZM4 17h2v2H4v-2Zm4 0h12v2H8v-2Z'
}
export const Ico = ({ n, size = 20 }: { n: string; size?: number }) => (
  <svg class="ico" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d={paths[n] ?? ''} />
  </svg>
)

// ---------------------------------------------------------------------------
// Script inline de tema (roda antes da pintura para evitar flash)
// ---------------------------------------------------------------------------
const themeInit = `(function(){try{var p=JSON.parse(localStorage.getItem('bs:prefs')||'{}');var t=p.theme||'dark';var d=document.documentElement;var r=t==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):t;d.setAttribute('data-theme',r);d.setAttribute('data-theme-pref',t);if(p.reduceMotion===true)d.setAttribute('data-motion','reduce');var rd=p.reader||{};var s=d.style;if(rd.size)s.setProperty('--r-size',rd.size+'px');if(rd.lh)s.setProperty('--r-lh',rd.lh);if(rd.width)s.setProperty('--r-width',rd.width+'px');if(rd.font==='sans')s.setProperty('--r-font','var(--font-ui)');if(rd.bg&&rd.bg!=='auto')d.setAttribute('data-rbg',rd.bg);}catch(e){}})();`

export interface LayoutProps {
  title: string
  description?: string
  path: string
  /** Slug do personagem (data-accent) e as cores dele (variáveis --c-dark/--c-light). */
  accent?: string
  accentStyle?: string
  bodyClass?: string
  noIndex?: boolean
  children?: any
}

const fonts =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;1,7..72,400&family=Pirata+One&family=Share+Tech+Mono&display=swap'

export const Logo = ({ small }: { small?: boolean }) => (
  <a class={`logo${small ? ' logo-sm' : ''}`} href="/" aria-label="BROKEN SOULS — página inicial">
    <svg class="logo-star" viewBox="-12 -12 24 24" aria-hidden="true">
      <path d="M0-11 2.200-2.200 11 0 2.200 2.200 0 11-2.200 2.200-11 0-2.200-2.200Z" fill="currentColor" />
    </svg>
    <span class="logo-text">BROKEN SOULS</span>
  </a>
)

/** Logo oficial (arte metálica) com fundo transparente. */
export const LogoArt = ({ class: cls, eager }: { class?: string; eager?: boolean }) => (
  <img
    class={`logo-art ${cls ?? ''}`}
    src="/static/img/logo.webp"
    alt="BROKEN SOULS — 暗黒の悪夢"
    width="976"
    height="528"
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
  />
)

function Header({ path }: { path: string }) {
  const active = (href: string) =>
    href === '/' ? path === '/' : path === href || path.startsWith(href + '/')
  const universe = nav.find((n) => n.children)!
  const inUniverse =
    universe.children!.some((c) => active(c.href)) || active('/universo') || active('/sistemas') || active('/dd')
  return (
    <header class="site-header" id="site-header">
      <div class="container header-row">
        <Logo />
        <nav class="main-nav" id="main-nav" aria-label="Principal">
          <ul>
            {nav.map((item) =>
              item.children ? (
                <li class="has-sub" data-sub>
                  <div class="sub-toggle">
                    <a href={item.href} aria-current={path === item.href ? 'page' : undefined} class={inUniverse ? 'is-active' : ''}>
                      {item.label}
                    </a>
                    <button
                      type="button"
                      class="sub-btn"
                      aria-expanded="false"
                      aria-controls="sub-universo"
                      aria-label="Abrir submenu de Universo"
                    >
                      <Ico n="chevron" size={16} />
                    </button>
                  </div>
                  <ul class="submenu" id="sub-universo">
                    {item.children.map((c) => (
                      <li>
                        <a href={c.href} aria-current={active(c.href) ? 'page' : undefined}>
                          <strong>{c.label}</strong>
                          <small>{c.hint}</small>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li>
                  <a href={item.href} class={active(item.href) ? 'is-active' : ''} aria-current={path === item.href ? 'page' : undefined}>
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
        <div class="header-tools">
          <a href="/busca" class="icon-btn" id="search-open" aria-label="Buscar no site" title="Buscar ( / )">
            <Ico n="search" />
          </a>
          <button type="button" class="icon-btn" id="theme-toggle" aria-label="Alternar tema" title="Alternar tema">
            <span class="t-moon"><Ico n="moon" /></span>
            <span class="t-sun"><Ico n="sun" /></span>
          </button>
          <a href="/preferencias" class="icon-btn" aria-label="Preferências" title="Preferências">
            <Ico n="gear" />
          </a>
          <button
            type="button"
            class="icon-btn menu-btn"
            id="menu-toggle"
            aria-expanded="false"
            aria-controls="main-nav"
            aria-label="Abrir menu"
          >
            <span class="m-open"><Ico n="menu" /></span>
            <span class="m-close"><Ico n="close" /></span>
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer class="site-footer" id="site-footer">
      <div class="container">
        <div class="orn orn-wide" aria-hidden="true"><span></span><i></i><span></span></div>
        <div class="footer-grid">
          <div class="footer-brand">
            <LogoArt class="logo-art-footer" />
            <p>{site.tagline}</p>
          </div>
          <nav aria-label="Explorar">
            <h2 class="footer-h">Explorar</h2>
            <ul>
              <li><a href="/obra">A obra</a></li>
              <li><a href="/capitulos">Capítulos</a></li>
              <li><a href="/personagens">Personagens</a></li>
              <li><a href="/novidades">Novidades</a></li>
              <li><a href="/galeria">Galeria</a></li>
            </ul>
          </nav>
          <nav aria-label="Universo">
            <h2 class="footer-h">Universo</h2>
            <ul>
              <li><a href="/worldbook">Worldbook</a></li>
              <li><a href="/sistemas">Souls e regras</a></li>
              <li><a href="/glossario">Glossário</a></li>
              <li><a href="/dd">Demons of the Dusk</a></li>
            </ul>
          </nav>
          <nav aria-label="Leitor">
            <h2 class="footer-h">Leitor</h2>
            <ul>
              <li><a href="/minha-leitura">Minha leitura</a></li>
              <li><a href="/preferencias">Preferências</a></li>
              <li><a href="/busca">Buscar</a></li>
              <li><a href="/sobre">Sobre e perguntas</a></li>
            </ul>
          </nav>
        </div>
        <div class="footer-credits">
          {site.credits.map((c) => (
            <p>{c}</p>
          ))}
          <p class="footer-local">Preferências, progresso e favoritos ficam salvos apenas neste navegador.</p>
        </div>
        <p class="footer-mark" aria-hidden="true">✦ BROKEN SOULS ✦</p>
      </div>
    </footer>
  )
}

const SearchDialog = () => (
  <dialog id="search-dialog" class="dlg" aria-labelledby="search-title">
    <form method="get" action="/busca" class="search-form" role="search">
      <div class="dlg-head">
        <h2 id="search-title">Buscar no site</h2>
        <button type="button" class="icon-btn" data-close aria-label="Fechar busca"><Ico n="close" /></button>
      </div>
      <label class="sr-only" for="search-input">Termo de busca</label>
      <div class="search-field">
        <Ico n="search" />
        <input id="search-input" type="search" name="q" placeholder="Personagens, lugares, regras, glossário…" autocomplete="off" />
        <button class="btn btn-primary" type="submit">Buscar</button>
      </div>
      <p class="hint">Procura em personagens, lugares, Souls e regras, glossário, novidades e capítulos publicados.</p>
      <div id="search-results" class="search-results" aria-live="polite"></div>
    </form>
  </dialog>
)

const ConfirmDialog = () => (
  <dialog id="confirm-dialog" class="dlg dlg-sm" aria-labelledby="confirm-title">
    <form method="dialog">
      <h2 id="confirm-title">Confirmar</h2>
      <p id="confirm-text"></p>
      <div class="dlg-actions">
        <button class="btn" value="cancel">Cancelar</button>
        <button class="btn btn-primary" value="ok" id="confirm-ok">Confirmar</button>
      </div>
    </form>
  </dialog>
)

export function Layout(p: LayoutProps) {
  const full = p.path === '/' ? site.name : `${p.title} · ${site.name}`
  const desc = p.description ?? site.description
  return (
    <>
      {raw('<!DOCTYPE html>')}
      <html lang="pt-BR" data-theme="dark">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{full}</title>
          <meta name="description" content={desc} />
          <meta name="theme-color" content="#09080D" />
          <meta property="og:title" content={full} />
          <meta property="og:description" content={desc} />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content="pt_BR" />
          {p.noIndex ? <meta name="robots" content="noindex" /> : null}
          <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />
          <script dangerouslySetInnerHTML={{ __html: themeInit }} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
          {aberturas[p.path] ? <link rel="preload" as="image" href={aberturas[p.path].img} fetchpriority="high" /> : null}
          <link rel="stylesheet" href={fonts} />
          <link rel="stylesheet" href="/static/style.css" />
        </head>
        <body class={p.bodyClass} data-path={p.path}>
          <a class="skip" href="#conteudo">Pular para o conteúdo</a>
          <Header path={p.path} />
          <div class={`page${p.accentStyle ? ' ch' : ''}`} data-accent={p.accent} style={p.accentStyle} id="page">
            {p.children}
          </div>
          <Footer />
          <button type="button" class="to-top" id="to-top" aria-label="Voltar ao topo" hidden>
            <Ico n="up" />
          </button>
          <SearchDialog />
          <ConfirmDialog />
          <div id="toast" class="toast" role="status" aria-live="polite"></div>
          <script src="/static/app.js" defer></script>
        </body>
      </html>
    </>
  )
}

// ---------------------------------------------------------------------------
// Peças reutilizáveis
// ---------------------------------------------------------------------------
export const Breadcrumb = ({ items }: { items: { label: string; href?: string }[] }) => (
  <nav class="breadcrumb" aria-label="Trilha de navegação">
    <ol>
      <li><a href="/">Início</a></li>
      {items.map((i, idx) => (
        <li>{i.href && idx < items.length - 1 ? <a href={i.href}>{i.label}</a> : <span aria-current="page">{i.label}</span>}</li>
      ))}
    </ol>
  </nav>
)

export const BackLink = ({ href, label = 'Voltar' }: { href: string; label?: string }) => (
  <a class="back" href={href} data-back>
    <Ico n="left" size={16} /> {label}
  </a>
)

export const Orn = () => (
  <div class="orn" aria-hidden="true"><span></span><i></i><span></span></div>
)

export const SectionTitle = ({ kicker, title, id, children }: { kicker?: string; title: string; id?: string; children?: any }) => (
  <div class="section-title">
    <div>
      {kicker ? <p class="kicker">{kicker}</p> : null}
      <h2 id={id}>{title}</h2>
    </div>
    {children}
  </div>
)

/** Estilo inline da abertura (wallpaper do topo) de uma rota; só a rota atual referencia a sua imagem. */
export const aberturaStyle = (route?: string) => {
  const a = route ? aberturas[route] : undefined
  return a ? `--ab-img:url('${a.img}');--ab-pos:${a.pos};--ab-pos-m:${a.posM}` : undefined
}

export const PageHead = (p: {
  kicker?: string
  title: string
  lead?: string
  crumbs: { label: string; href?: string }[]
  back?: string
  actions?: any
  /** Rota cuja abertura (wallpaper) aparece atrás do título. Omitir = cabeçalho simples. */
  abertura?: string
}) => {
  const ab = aberturaStyle(p.abertura)
  return (
    <header class={`page-head${ab ? ' abertura on-dark' : ''}`} style={ab}>
      <div class="container">
        <div class="page-head-top">
          <Breadcrumb items={p.crumbs} />
          {p.back ? <BackLink href={p.back} /> : null}
        </div>
        {p.kicker ? <p class="kicker">{p.kicker}</p> : null}
        <h1>{p.title}</h1>
        {p.lead ? <p class="lead">{p.lead}</p> : null}
        {p.actions ? <div class="head-actions">{p.actions}</div> : null}
      </div>
    </header>
  )
}

export const Toc = ({ items }: { items: { id: string; label: string }[] }) =>
  items.length > 1 ? (
    <nav class="toc" aria-label="Nesta página" id="toc">
      <details open>
        <summary>Nesta página</summary>
        <ol>
          {items.map((i) => (
            <li><a href={`#${i.id}`} data-toc-link>{i.label}</a></li>
          ))}
        </ol>
      </details>
    </nav>
  ) : null

export const FavButton = (p: { url: string; title: string; kind: string }) => (
  <button type="button" class="btn btn-ghost fav" data-fav-url={p.url} data-fav-title={p.title} data-fav-kind={p.kind} aria-pressed="false">
    <Ico n="star" size={18} /> <span data-fav-label>Favoritar</span>
  </button>
)

export const CopyLink = ({ label = 'Copiar link', url }: { label?: string; url?: string }) => (
  <button type="button" class="btn btn-ghost" data-copy={url}>
    <Ico n="link" size={18} /> <span>{label}</span>
  </button>
)

export const Related = ({ items, title = 'Relacionados' }: { items: Ref[]; title?: string }) =>
  items.length ? (
    <section class="related" aria-labelledby="rel-title">
      <h2 id="rel-title" class="h-sm">{title}</h2>
      <ul class="related-list">
        {items.map((r) => (
          <li>
            <a href={r.url} class="mini-card">
              <span class="tag">{r.kind}</span>
              <strong>{r.title}</strong>
              {r.sensitive ? <small>Conteúdo sensível</small> : <small>{r.summary}</small>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  ) : null

/** Imagem com proporção reservada e carregamento tardio. */
export const Art = ({ src, alt, ratio = '3/2', eager, class: cls }: { src: string; alt: string; ratio?: string; eager?: boolean; class?: string }) => (
  <img class={`art ${cls ?? ''}`} src={src} alt={alt} style={`aspect-ratio:${ratio}`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
)

export const EmptyState = ({ title, text, children }: { title: string; text?: string; children?: any }) => (
  <div class="empty">
    <svg viewBox="-20 -20 40 40" width="44" height="44" aria-hidden="true">
      <path d="M0-18 3.800-3.800 18 0 3.800 3.800 0 18-3.800 3.800-18 0-3.800-3.800Z" fill="none" stroke="currentColor" stroke-width="1.200" />
    </svg>
    <h2>{title}</h2>
    {text ? <p>{text}</p> : null}
    {children}
  </div>
)

export const Prose = ({ html, class: cls }: { html: string; class?: string }) => (
  <div class={`prose ${cls ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />
)

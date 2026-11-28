import { Layout, Ico, SectionTitle, Orn, Art, LogoArt, aberturaStyle } from '../components/Layout'
import { CharCard } from '../components/Characters'
import { site } from '../content/site'
import { getCharacters, getChapters, getPosts, getPlaces, getSystems } from '../lib/content'
import { fmtDate, jsonScript } from './shared'

export function Home() {
  const chars = getCharacters()
  const posts = getPosts().slice(0, 3)
  const chapters = getChapters()
  const places = getPlaces().slice(0, 4)
  const rules = getSystems().slice(0, 4)

  return (
    <Layout title="Início" path="/" bodyClass="is-home">
      <main id="conteudo">
        <section class="hero abertura-home" aria-labelledby="hero-title" style={aberturaStyle('/')}>
          <div class="hero-bg" aria-hidden="true">
            {site.cover ? (
              <img class="hero-art" src={site.cover.src} alt="" loading="eager" decoding="async" />
            ) : null}
            <div class="hero-grid"></div>
            <div class="hero-grain"></div>
            <div class="hero-scan"></div>
          </div>
          <div class="container hero-inner">
            <p class="kicker hero-kicker">Fantasia urbana · drama · mistério existencial</p>
            <h1 id="hero-title" class="hero-title">
              <span class="sr-only">Broken Souls</span>
              <span aria-hidden="true" class="hero-logo-wrap"><LogoArt class="hero-logo" eager /></span>
            </h1>
            <div class="orn orn-hero" aria-hidden="true"><span></span><i></i><span></span></div>
            <p class="hero-lead">
              Em Cinderfall, torres modernas dividem o horizonte com construções góticas. É ali que três jovens
              descobrem que compreender o mundo pode exigir questionar a própria existência.
            </p>
            <div class="btn-row">
              <a class="btn btn-primary btn-lg" href="/obra">Conheça a obra</a>
              <a class="btn btn-lg" href="/capitulos">Ver capítulos</a>
            </div>
            <div id="continue-reading" class="continue" hidden>
              <span class="continue-label">Continuar leitura</span>
              <a id="continue-link" class="continue-link" href="/capitulos">
                <strong id="continue-title"></strong>
                <small id="continue-pct"></small>
                <Ico n="right" size={18} />
              </a>
            </div>
          </div>
        </section>

        <section class="section container" id="sinopse" aria-labelledby="sinopse-title">
          <div class="synopsis">
            <div>
              <p class="kicker">Sinopse</p>
              <h2 id="sinopse-title" class="display">Entre torres e catedrais</h2>
            </div>
            <div>
              <blockquote class="synopsis-text">
                <p>{site.synopsis}</p>
              </blockquote>
              <p class="btn-row">
                <a class="btn" href="/obra">Ler a apresentação completa <Ico n="right" size={16} /></a>
              </p>
            </div>
          </div>
        </section>

        <section class="section container" id="protagonistas" aria-labelledby="prot-title">
          <SectionTitle kicker="Elenco" title="Quatro destinos, um mesmo cruzamento" id="prot-title">
            <a class="more" href="/personagens">Ver todos <Ico n="right" size={16} /></a>
          </SectionTitle>
          <ul class="cast-grid cast-home" data-count={chars.length}>
            {chars.map((c, i) => (
              <li>
                <CharCard c={c} n={i + 1} />
              </li>
            ))}
          </ul>
        </section>

        <section class="section container" id="novidades" aria-labelledby="nov-title">
          <SectionTitle kicker="Novidades" title="Avisos do autor" id="nov-title">
            <a class="more" href="/novidades">Todas as novidades <Ico n="right" size={16} /></a>
          </SectionTitle>
          {posts.length ? (
            <ul class="news-list">
              {posts.map((p) => (
                <li>
                  <a class="news-card" href={`/novidades/${p.slug}`}>
                    <p class="tag">{p.category}{p.date ? ` · ${fmtDate(p.date)}` : ''}</p>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p class="muted">Ainda não há novidades.</p>
          )}
          {chapters.length === 0 ? (
            <p class="status-line"><span class="dot"></span> O primeiro capítulo está em preparação.</p>
          ) : null}
        </section>

        <section class="section container" id="universo" aria-labelledby="uni-title">
          <SectionTitle kicker="Universo" title="Um mundo para explorar" id="uni-title">
            <a class="more" href="/universo">Entrar no universo <Ico n="right" size={16} /></a>
          </SectionTitle>
          <ul class="places-grid">
            {places.map((p) => (
              <li>
                <a class="place-card" href={`/worldbook/${p.slug}`}>
                  <Art src={p.image ?? `/static/art/${p.motif}.svg`} alt={p.alt ?? ''} ratio="16/10" />
                  <div class="place-body">
                    <p class="tag">{p.kind}</p>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <p class="btn-row"><a class="btn" href="/worldbook">Ver todo o Worldbook</a></p>
        </section>

        <section class="section container" id="souls" aria-labelledby="souls-title">
          <div class="souls-band">
            <div>
              <p class="kicker">Souls e regras</p>
              <h2 id="souls-title" class="display">Como a energia espiritual funciona</h2>
              <p>
                Souls é a energia espiritual usada por quem nasce com predisposição. Entenda a reserva limitada, as
                patentes de E a SS e as técnicas avançadas.
              </p>
              <p class="btn-row">
                <a class="btn btn-primary" href="/sistemas/souls">Ler “O que são Souls”</a>
                <a class="btn" href="/sistemas">Todas as regras</a>
              </p>
            </div>
            <ul class="rule-links">
              {rules.map((r) => (
                <li>
                  <a href={`/sistemas/${r.slug}`}>
                    <strong>{r.title}</strong>
                    <small>{r.kicker}</small>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section class="section container tight" aria-label="Atalhos">
          <Orn />
          <ul class="shortcut-row">
            <li><a href="/glossario">Glossário</a></li>
            <li><a href="/dd">Demons of the Dusk</a></li>
            <li><a href="/galeria">Galeria</a></li>
            <li><a href="/sobre">Onde começar?</a></li>
          </ul>
        </section>
      </main>
      {jsonScript(
        'bs-chapters',
        chapters.map((c) => ({ slug: c.slug, number: c.number, title: c.title }))
      )}
    </Layout>
  )
}

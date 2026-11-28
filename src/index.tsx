import { Hono } from 'hono'
import { Home } from './pages/home'
import {
  Obra, Personagens, PersonagemPage, Worldbook, LugarPage, Universo, Sistemas, SistemaPage,
  Glossario, TermoPage, DD, Galeria, Sobre, Objetos
} from './pages/content-pages'
import {
  Capitulos, CapituloPage, Novidades, PostPage, Busca, Preferencias, MinhaLeitura, NotFound
} from './pages/reader-pages'
import {
  getCharacters, characterRedirects, getPlaces, getSystems, getGlossary, getPosts, getChapters, search, termIndex
} from './lib/content'

const app = new Hono()

app.use('*', async (c, next) => {
  await next()
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
})

// Normaliza barra final: /capitulos/ -> /capitulos
app.use('*', async (c, next) => {
  const u = new URL(c.req.url)
  if (u.pathname.length > 1 && u.pathname.endsWith('/')) {
    u.pathname = u.pathname.replace(/\/+$/, '')
    return c.redirect(u.pathname + u.search, 301)
  }
  await next()
})

const revealed = (c: any) => c.req.query('revelar') === '1'
const nf = (c: any) => c.html(<NotFound path={new URL(c.req.url).pathname} />, 404)

app.get('/', (c) => c.html(<Home />))
app.get('/obra', (c) => c.html(<Obra />))
app.get('/universo', (c) => c.html(<Universo />))

app.get('/capitulos', (c) => c.html(<Capitulos />))
app.get('/capitulos/:slug', (c) => {
  const ch = getChapters().find((x) => x.slug === c.req.param('slug'))
  return ch ? c.html(<CapituloPage c={ch} revealed={revealed(c)} />) : nf(c)
})

app.get('/personagens', (c) => c.html(<Personagens />))
app.get('/personagens/:slug', (c) => {
  const old = characterRedirects[c.req.param('slug')]
  if (old) {
    const q = new URL(c.req.url).search
    return c.redirect(`/personagens/${old}${q}`, 301)
  }
  const p = getCharacters().find((x) => x.slug === c.req.param('slug'))
  return p ? c.html(<PersonagemPage c={p} revealed={revealed(c)} skin={c.req.query('skin')} />) : nf(c)
})

app.get('/worldbook', (c) => c.html(<Worldbook />))
app.get('/worldbook/:slug', (c) => {
  const p = getPlaces().find((x) => x.slug === c.req.param('slug'))
  return p ? c.html(<LugarPage p={p} revealed={revealed(c)} />) : nf(c)
})

app.get('/sistemas', (c) => c.html(<Sistemas />))
app.get('/sistemas/:slug', (c) => {
  const a = getSystems().find((x) => x.slug === c.req.param('slug'))
  return a ? c.html(<SistemaPage a={a} revealed={revealed(c)} />) : nf(c)
})

app.get('/glossario', (c) => c.html(<Glossario />))
app.get('/glossario/:slug', (c) => {
  const g = getGlossary().find((x) => x.slug === c.req.param('slug'))
  return g ? c.html(<TermoPage g={g} revealed={revealed(c)} />) : nf(c)
})

app.get('/objetos', (c) => c.html(<Objetos />))
app.get('/dd', (c) => c.html(<DD />))
app.get('/galeria', (c) => c.html(<Galeria />))

app.get('/novidades', (c) => c.html(<Novidades />))
app.get('/novidades/:slug', (c) => {
  const p = getPosts().find((x) => x.slug === c.req.param('slug'))
  return p ? c.html(<PostPage p={p} revealed={revealed(c)} />) : nf(c)
})

app.get('/busca', (c) => c.html(<Busca q={(c.req.query('q') ?? '').slice(0, 100)} />))
app.get('/preferencias', (c) => c.html(<Preferencias />))
app.get('/minha-leitura', (c) => c.html(<MinhaLeitura />))
app.get('/sobre', (c) => c.html(<Sobre />))

// Busca instantânea (somente título/tipo/resumo; sem rascunhos; sensíveis sem resumo)
app.get('/api/search', (c) => {
  const q = (c.req.query('q') ?? '').slice(0, 100)
  const out = search(q, 8).map(({ title, url, kind, summary, sensitive }) => ({ title, url, kind, summary, sensitive: !!sensitive }))
  c.header('Cache-Control', 'no-store')
  return c.json(out)
})

app.get('/api/terms', (c) => {
  c.header('Cache-Control', 'public, max-age=300')
  return c.json(termIndex())
})

app.get('/robots.txt', (c) => c.text('User-agent: *\nAllow: /\n'))
app.notFound((c) => nf(c))

export default app

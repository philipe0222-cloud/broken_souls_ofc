import { Layout, PageHead, EmptyState } from '../components/Layout'
import type { Entry } from '../types'

export const fmtDate = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** JSON seguro para <script type="application/json"> */
export const jsonScript = (id: string, data: unknown) => (
  <script
    type="application/json"
    id={id}
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
    }}
  />
)

/**
 * Conteúdo sensível: o servidor NÃO envia o texto sem a ação consciente (?revelar=1).
 * Assim o material nunca fica apenas escondido visualmente no HTML.
 * Se o leitor desligar "Evitar spoilers" em Preferências, o app.js abre direto.
 */
export const needsGate = (e: Entry, revealed: boolean) => !!e.sensitive && !revealed

export function GatePage(p: {
  entry: Entry
  path: string
  title: string
  kind: string
  back: string
  backLabel: string
}) {
  return (
    <Layout title={p.title} path={p.path} noIndex description="Conteúdo sensível. Abra apenas se quiser.">
      <main id="conteudo" class="container narrow gate" data-gate data-gate-url={`${p.path}?revelar=1`}>
        <PageHead
          kicker={p.kind}
          title={p.title}
          crumbs={[{ label: p.backLabel, href: p.back }, { label: p.title }]}
          back={p.back}
        />
        <EmptyState
          title="Esta página contém conteúdo sensível"
          text={
            p.entry.spoilerNote ??
            'Ela pode revelar acontecimentos da história. Abra apenas se quiser saber antes de ler a obra.'
          }
        >
          <div class="btn-row">
            <a class="btn btn-primary" href={`${p.path}?revelar=1`} rel="nofollow">
              Abrir mesmo assim
            </a>
            <a class="btn" href={p.back}>
              Voltar
            </a>
          </div>
          <p class="hint">
            Para não ver esse aviso, desligue “Evitar spoilers” em <a href="/preferencias">Preferências</a>.
          </p>
        </EmptyState>
      </main>
    </Layout>
  )
}

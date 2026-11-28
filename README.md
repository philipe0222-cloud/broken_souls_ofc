# BROKEN SOULS — site da obra

Portal de leitura e enciclopédia de **Broken Souls** (fantasia urbana, drama e mistério existencial).
Hono + TypeScript (JSX) rodando em Cloudflare Pages. Sem banco de dados: todo o conteúdo fica em arquivos do projeto.
Preferências, progresso de leitura e favoritos ficam no `localStorage` do leitor.

## Rodar

```bash
npm install
npm run build
pm2 start ecosystem.config.cjs   # http://localhost:3000
```

## Onde editar

| O que | Arquivo |
|---|---|
| Nome, sinopse, menu, créditos | `src/content/site.ts` |
| Personagens e **skins** | `src/content/personagens/<slug>.ts` (um arquivo por personagem; copie `_modelo.ts`) |
| Lugares / Worldbook | `src/content/places.ts` |
| Regras de Souls | `src/content/systems.ts` |
| Glossário (vira link automático nos textos) | `src/content/glossary.ts` |
| Novidades | `src/content/posts.ts` |
| Galeria | `src/content/media.ts` |
| **Capítulos** | `content/capitulos/*.md` (copie `_modelo-capitulo.md`; arquivos com `_` não são publicados) |
| Visual (cores, efeitos) | `public/static/style.css` |

## Skins dos personagens

O visual principal é a skin com `main: true`; as outras são variantes. Hoje o **Spike** tem 4:

| Skin | Arquivo | Papel |
|---|---|---|
| Uniforme listrado | `public/static/img/skins/uniforme.webp` | **principal** (aparece nos cartões, home e galeria) |
| Caveira e cargo | `.../caveira.webp` | skin |
| Tropical | `.../tropical.webp` | skin |
| Ossos | `.../ossos.webp` | skin |

Na ficha (`/personagens/spike`) aparece o palco com seletor. Funciona com clique, setas do teclado e também por link:
`/personagens/spike?skin=ossos` (inclusive sem JavaScript).

### Como adicionar uma skin ou os outros personagens

1. Se a arte tem fundo cinza chapado, recorte: `python3 tools/cutout.py arte.png public/static/img/skins/nome.webp`
   (anota a largura x altura que o script imprime).
2. Em `src/content/personagens/<slug>.ts`, crie a lista (como `spikeSkins`) e ligue ao personagem:

```ts
const aidenSkins: Skin[] = [
  { id: 'principal', name: 'Visual principal', main: true,
    image: '/static/img/skins/aiden-principal.webp', w: 400, h: 1024,
    alt: 'Descrição da roupa para leitores de tela.' },
  { id: 'casual', name: 'Casual', note: 'Jaqueta jeans', image: '/static/img/skins/aiden-casual.webp', w: 420, h: 1020, alt: '...' }
]
// no personagem:  cutout: true, image: aidenSkins[0].image, alt: aidenSkins[0].alt, skins: aidenSkins,
```

Sem `skins`, o personagem mostra só o retrato (`image` + `alt`); sem nada, aparece o espaço reservado com a inicial.

## Visual

Paleta **roxo, preto e cinza**, tema **escuro (padrão) e claro**, com camada cyberpunk sutil: grade técnica, brilho violeta,
cantos de HUD em prata-lilás nos cartões, botões chanfrados com degradê roxo, fontes mono nos rótulos.
Não há ciano, magenta nem cores quentes na interface: os acentos dos personagens (`color` / `colorLight`) também são tons de roxo e cinza. Efeitos fortes (varredura e "glitch" do logo) ficam só no hero e **desligam**
com "Reduzir movimento" (Preferências) ou `prefers-reduced-motion`. O texto de leitura dos capítulos não recebe efeitos.
As cores ficam nas variáveis `--accent`, `--accent-2`, `--silver` etc. no topo do `style.css`.

## Artes

- `public/static/img/logo.webp` — logo oficial (fundo transparente), usado no hero e no rodapé.
- `public/static/img/fundo-esqueleto.webp` — arte do Esqueleto, usada como fundo do hero.
- `public/static/img/skins/` — skins do Spike.
- `public/static/img/broken-souls/` — retratos, skins e fundos de abertura (personagens e páginas).
- `public/static/art/*.svg` — composições **provisórias** dos lugares (gerar de novo: `tools/gen-art.py`). Troque pelas oficiais em `places.ts` (`image`).

## Rotas

`/` · `/obra` · `/capitulos` · `/capitulos/:slug` · `/personagens` · `/personagens/:slug[?skin=id]` · `/worldbook[/:slug]` ·
`/sistemas[/:slug]` · `/glossario[/:slug]` · `/dd` · `/galeria` · `/novidades[/:slug]` · `/busca?q=` · `/preferencias` ·
`/minha-leitura` · `/sobre` · `/api/search` · `/api/terms`.
Conteúdo sensível (spoiler) abre com aviso (`?revelar=1`).

## Pendências

- Aiden, Annie e Scott já têm retrato e uma skin; faltam as demais skins deles — siga "Como adicionar uma skin".
- Nenhum capítulo publicado ainda (`content/capitulos/`).
- Artes oficiais dos lugares; campo `author` em `site.ts` está vazio.
- Deploy: `npm run deploy` (Cloudflare Pages).

# EGUN — TCC de Publicidade e Propaganda

**Diogo Gonçalves e Pedro Branco · Uniritter · 2026**

EGUN é uma marca de streetwear contemporâneo inspirada na cultura afro-brasileira, na ancestralidade e na expressão individual, construída como uma **marca mutante**. Este repositório contém o TCC em formato de apresentação web (Slidev + Vue), conforme autorizado pelo professor orientador.

| Material | Slides | Uso |
|---|---|---|
| `apresentacao-completa/` | 79 | Documento principal do TCC: 36 tópicos acadêmicos em 9 capítulos |
| `apresentacao-banca/` | 16 | Defesa oral (~13 min), com roteiro nas notas do apresentador |

---

## Estrutura

```
egun-tcc/
├── apresentacao-completa/
│   ├── slides.md            capa, pergunta, sumário + importação dos capítulos
│   └── pages/01..09-*.md    um arquivo por capítulo
├── apresentacao-banca/
│   └── slides.md            16 slides + notas de fala (presenter mode)
├── tema-egun/               tema Slidev próprio (compartilhado pelas duas)
│   ├── components/          Photo, Logo, MutantSymbol, Tag, Kicker, Divider, Grain, Placeholder, Src
│   ├── layouts/  styles/  setup/  global-bottom.vue (barra de progresso)
├── assets/
│   ├── marca/               logotipo e símbolo oficiais extraídos do PDF (preto/branco, PNG transparente)
│   ├── img/                 fotografias recortadas do material original no Canva
│   └── canva-original/      exportação das páginas do Canva usadas como fonte
├── referencias/
│   ├── referencias-abnt.md       bibliografia completa (ABNT)
│   ├── fontes-verificadas.md     dados usados + URL + status de verificação
│   ├── analise-canva.md          análise dos 31 slides originais (conteúdo, lacunas, design)
│   └── roteiro-banca.md          roteiro de fala com tempos
├── scripts/                 sync-assets.mjs, build-index.mjs
└── package.json
```

As imagens ficam em `/assets` (fonte única). O comando `npm run sync` copia tudo para o `public/` de cada apresentação; ele roda sozinho antes de `dev`, `build` e `export`.

## Como rodar

Requer **Node.js 20+**.

```bash
npm install
npm run dev:completa     # http://localhost:3030
npm run dev:banca        # http://localhost:3031
```

Atalhos (Slidev): `→ / espaço` avança · `←` volta · `f` tela cheia · `o` visão geral · `g` ir para slide · `d` modo escuro.
Modo apresentador (com as notas de fala): `http://localhost:3031/presenter/`.

## Publicar

```bash
npm run build            # gera dist/ com dist/completa, dist/banca e dist/index.html
npm run preview          # serve dist/ em http://localhost:4173
```

A pasta `dist/` é estática: pode ir para GitHub Pages, Netlify ou Vercel. Para o GitHub Pages em `usuario.github.io/egun-tcc/`, troque `--base /completa/` por `--base /egun-tcc/completa/` (o mesmo vale para a banca) em `package.json`.

PDF: `npm run export:completa` e `npm run export:banca`. Usam Playwright; na primeira vez, rode `npx playwright install chromium`.

> **Apresentar offline:** as fontes (Bespoke Sans e JetBrains Mono) são carregadas da Fontshare e do Google Fonts. Sem internet, entra o fallback do sistema (Arial/Helvetica), sem quebrar o layout. Para garantir, abra a apresentação uma vez com internet antes da banca ou leve o PDF exportado.

---

## Decisões de projeto

**Rigor.** Todo conteúdo carrega uma etiqueta: `Dado verificado` · `Hipótese estratégica` · `Proposta criativa` · `A validar` · `Do material original`. Nenhum número foi inventado. Os dados de mercado e de sociedade estão listados em `referencias/fontes-verificadas.md`.

**Marca mutante.** O componente `MutantSymbol.vue` aplica seis operações (cortar, repetir, escalar, vazar, sobrepor, gravar) ao **arquivo oficial** do símbolo usando máscaras CSS. A forma nunca é redesenhada e a marca nunca recebe cor, respeitando o manual original. O slide 05.5 (completa) e o slide 08 (banca) são interativos.

**Identidade oficial preservada.** O logotipo e o símbolo vêm do PDF fornecido, e a fonte (Bespoke Sans) e a paleta (preto, branco, vermelho) vêm do Canva. As versões "condensada" e "assinatura" não existiam e aparecem como **espaço reservado**.

**Direção de arte.** Editorial independente e brutalista: escala tipográfica extrema, contorno × massa, papel rasgado, grão analógico, fotografia P&B de alto contraste, grid assimétrico e vermelho só como acento. São transições próprias (`egun-cut`, `egun-drop`), cada slide com composição própria, e as animações respeitam `prefers-reduced-motion`.

## Pendências (aparecem como `A validar` nos slides)

- [ ] Consultar lideranças de terreiro e do culto aos Egungun sobre o naming
- [ ] Busca de anterioridade no INPI, classe 25 (vestuário)
- [ ] 8 a 12 entrevistas para validar público e personas
- [ ] Arquivos oficiais das versões condensada e assinatura; **logotipo vetorial (SVG)**. O PDF contém só imagens raster de cerca de 700 px.
- [ ] Códigos oficiais de cor (o vermelho #E1060F é uma aproximação)
- [ ] Intenção do autor na anatomia do símbolo
- [ ] Ficha técnica da calça baggy e das demais peças
- [ ] Licença comercial da Bespoke Sans (Fontshare/ITF)
- [ ] Modelo, percentual e beneficiários da devolução
- [ ] Créditos das fotografias herdadas do Canva (uma traz a marca da Revista ZUM)
- [ ] Conferir edição e ano das referências marcadas com `*`

## Créditos

Logotipo, símbolo, conceito, textos-base e imagens de produto: material original dos autores. As fotografias de terceiros vindas do Canva são de uso acadêmico: licencie ou substitua antes de qualquer publicação externa.

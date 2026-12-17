# AGENTS.md — instagram

Guia para agentes (e humanos) que mexem neste template. Escrito para este projeto; não é o AGENTS.md genérico do boilerplate.

## O que é

Template DSPLAY (`dsplay-template-instagram`) que mostra posts do Instagram vindos do feed do DSPLAY (`dsplay_media`). **Um único template com dois estilos**, escolhidos pela variável `style` (`neo` = neomórfico, padrão; `impact` = brutalista), conforme a regra do catálogo (mesma estrutura de zonas com outra pele = estilo, não template novo). Variável `display_mode`: `post` (cartão completo: cabeçalho, mídia, legenda, chips, QR) ou `image_only` (só a mídia, com o mínimo de informação). Standalone: fora do monorepo `dsplay-templates`; a entrada no monorepo é feita depois, por ordem do Alê. React 19 + Vite 8 + Sass indentado, `@dsplay/react-template-utils` 5.3.0, `@dsplay/template-manifest`, `qrcode.react` 4.2.0, i18next (en, pt, es, it, de, nl). Sem `moment`: datas por `src/util/date.js`.

## Estrutura real

```
index.html                      <-- pinta a cor de fundo do estilo ativo antes de qualquer script (lê window.dsplay_template)
vite.config.js                  <-- porta 5213; plugin do manifesto; legacy + terser
public/
  dsplay-data.js                <-- mock de dev, por parâmetros de URL (?style=neo|impact e demais, ver o cabeçalho)
  test-assets/                  <-- fotos/logo SVG de teste; ficam fora do build e do zip
scripts/pack.mjs                <-- zipa build/ em template.zip (zera dsplay-data.js)
src/
  index.jsx, i18n.js, fonts.sass (3 faces), style.sass, setup-tests.js, sanity.test.js
  styles/_effects.sass, _mixins.sass  <-- só fade-in / fade-out; nenhuma animação nova sem spec
  hooks/
    use-settings.js             <-- ÚNICO lugar que lê variáveis; monta `theme` (neo) ou `plate`/`onPlate` (impact)
    use-stage.js, use-logo.js, use-image-ok.js, use-post-media.js, view-context.js
  util/
    stage.js                    <-- formatos (land, port, sq, wide, h, v) e tela de projeto em rem (comum)
    layout-neo.js, layout-impact.js  <-- retângulos por formato de cada pele (+ SHADOW duras só no impact)
    theme.js (neo), plate.js (impact), fit.js, text.js, post.js, date.js, logo.js, color.js (+ .test.js ao lado)
  components/                   <-- uma pasta por componente
    app          escolhe pele, fontes do Loader por estilo, fundo, card (neo)
    rotator, icons               <-- comuns
    avatar, caption, chips, empty, header, image-only, logo-tile, media-well, post-bar, post-card, qr-tile, seal
                 <-- index.jsx escolhe `neo.jsx` ou `impact.jsx` por `style`; cada pele tem seu `.sass`
```

### Como as duas peles convivem

- `useView().style` é `'neo'` ou `'impact'`. O `index.jsx` de cada componente só despacha; o DOM da outra pele **nunca** é montado.
- Todo seletor de pele fica sob a classe raiz (`.app.style-neo` / `.app.style-impact`): em `neo.sass`/`impact.sass` a única linha de topo é `.style-neo` / `.style-impact`. Nenhuma regra de uma pele vale na outra; o `sanity.test.js` confere no CSS final.
- Nada de relevo (JS inline) no impact e nada de sombra dura no neo: o neo usa `reliefShadow(theme, …)`, o impact usa as constantes `SHADOW` de `layout-impact.js` (blur 0).
- Mexeu em um componente? Altere as duas peles ou justifique. Lógica que não é de pele (dados, texto, data, logo, estado) vai para `hooks/` ou `util/`, não para `neo.jsx`/`impact.jsx`.
- Fontes: as 3 faces (Roboto 400, Roboto 700, Oswald 700) ficam no pacote; o `Loader` lista só as do estilo ativo (neo: Roboto 400/700; impact: Oswald 700 e Roboto 700). Nenhuma regra do outro estilo pode usar uma face que o Loader não carregou.

## Comandos

- `npm start` — dev server em http://localhost:5213/ (cenários: `?n=4&text=long&media=video&display_mode=image_only`...; ver `public/dsplay-data.js`).
- `npm run build` — lint e build de produção (gera `build/` e `build/template-variables.json`).
- `npm test` — Vitest (inclui checagens do CSS final e do ES5 do bundle legacy; rodam contra o `build/`, então rode `npm run build` antes).
- `npm run linter` / `linter:fix` — ESLint em `src`.
- `npm run zip` — build + `template.zip` para o DSPLAY Web Manager.
- Tudo via WSL bash; nunca PowerShell.

## Como o layout funciona

- A tela de projeto é em **rem** (1 rem = 10 px na tela de projeto: land 192×108, port 108×192, sq 108×108, wide 192×48, barra H 5,2 rem de altura, barra V 20×192). `use-stage` mede a janela, escolhe o formato e escala; não há `vw/vh`, `clamp()` nem media query para isso.
- Cada formato tem retângulos absolutos em `util/layout-neo.js` e `util/layout-impact.js` (`box([x,y,w,h])`); o interior de cada bloco é flex. Para mover algo, mude o retângulo, não adicione margens soltas.
- A legenda (`caption`) se ajusta por **medição no DOM** (`util/fit.js`): corpo 5,0→4,5, depois descarta hashtags finais, depois `-webkit-line-clamp` com reticências. Hashtags, menções, links e telefone são nós React (não `innerHTML`); `.tok` é `inline-block; nowrap` com ellipsis, o telefone é `span` comum (pode quebrar linha).
- Cabeçalho: se nome + @handle não cabem, o handle some (prop `room`); data+hora que não cabem ao lado da logo viram só a data curta. Post só de mídia: poço de mídia à esquerda, centro da coluna vazio.
- Entrada: fade a partir de `.dsplay-ready` (Loader em modo `reveal`; sem intro própria). Troca entre posts: crossfade por opacidade (Rotator). Sem `filter`, `backdrop-filter`, blur de foco, `transform` animado pesado.
- `animation_enabled=false` desliga as transições, não o conteúdo.

## Variáveis (`dsplay_template`)

Todas lidas em `hooks/use-settings.js` com `useTemplateVal`; o manifesto é gerado no build a partir dessas chamadas (não edite `template-variables.json` à mão). Chaves legadas de outros templates **não** são lidas. São 18.

| Chave | Tipo | Padrão | Vale em | Efeito |
|---|---|---|---|---|
| `style` | string | `neo` | os dois | `neo` \| `impact`; qualquer outro valor cai em `neo` |
| `display_mode` | string | `post` | os dois | `post` \| `image_only` |
| `color_primary` | color | vazio | os dois | vazio = padrão do estilo e da rede, **resolvido em código** (o manifesto grava `""`). neo: acento (`#B3205F` claro / `#FF7AA8` escuro; revalidado 4,5:1, F-005). impact: a **placa** (laranja `#FF9500`; texto por `inkOn`) |
| `background_image`, `background_image_portrait` | image | vazio | os dois | neo: atrás do cartão. impact: substitui a placa (não nas barras H/V) |
| `theme`, `background_color`, `relief_strength` | string/color | `light` / vazio / `normal` | **só neo** | no impact são lidas e ignoradas, sem erro |
| `show_user`, `show_qr_code`, `show_date`, `show_metrics`, `show_network_icon` | boolean | `true` | os dois | blocos do cartão |
| `media_fit` | string | `cover` | os dois | `cover` \| `contain` |
| `logo`, `logo_url`, `color_logo_background` | — | vazio | os dois | **sem logo padrão**: só aparece o logo que o operador enviou (upload → URL, 8 s); sem logo ou se falhar, nada é desenhado. `show_logo` não existe mais |
| `animation_enabled` | boolean | `true` | os dois | liga/desliga transições |

Nome e foto do usuário vêm **só** de `media.result.data.user` (`profile_picture`/`user_screen_name` foram removidas). Link vazio = sem QR. O CMS não esconde campo por valor de outro: os rótulos das 3 chaves só-neo levam o sufixo "(estilo Neomorfismo)" (a confirmar com o Paulo).

## Regras do estilo neomórfico (`style=neo`)

- Relevo vem de `util/theme.js` (`buildTheme`): sombras clara/escura derivadas da cor-base, nunca preto/branco puros por conta própria. Mexeu em cor? Rode `theme.test.js`.
- Peças em relevo (cartão, poço da mídia, chips, QR) vs. rebaixadas (campo de legenda); o chip do `image_only` é elevado.
- Acento só como texto quando contrasta ≥ 4,5:1 (`theme.accentOk`); senão use `theme.text`.
- Raios e sombras vêm de `util/layout-neo.js`/`theme`; não invente valores por componente.
- Sombras com blur são permitidas aqui (é o estilo), mas só `box-shadow`; nada de `filter`/`backdrop-filter`.

## Regras do estilo brutalista (`style=impact`)

- Só duas cores de base: tinta `#141414` e papel `#FFFFFF`, mais a **placa** (`color_primary`, padrão laranja `#FF9500`). `util/plate.js`: `plateOf` valida o hex; `inkOn` escolhe tinta/branco sobre a placa (≥ 7:1 tinta, ≥ 4,5:1 branco, senão papel com tinta). Mexeu em cor? Rode `plate.test.js`.
- Sombras duras (`blur 0`, constantes `SHADOW` em `util/layout-impact.js`), bordas de tinta, cantos retos, sem gradiente e sem relevo.
- Tipografia só **Oswald 700** (títulos/números) e **Roboto 700**; nada de Roboto 400 nesta pele.
- Sem marca d'água. A placa é por rede (Instagram laranja).

## Compatibilidade (Android 6 / WebView Chrome 44–45)

- `browserslist` precisa manter `Chrome >= 45` e `Android >= 4.4`; `build.minify` fica `'terser'` (o oxc reintroduz sintaxe moderna). O bundle legacy + `es5PolyfillsChunk` é obrigatório.
- **Proibido no CSS final:** `filter`, `backdrop-filter`, `gap`, `grid`, `inset:`, `var(--…)`, `clamp()`, `min()`/`max()`, `aspect-ratio`. Use `margin`, flex, `top/right/bottom/left`. `sanity.test.js` e os testes de build checam isso no `build/` (sombra com blur só no escopo `.style-neo`; só blur 0 no `.style-impact`); se um falhar, corrija a fonte, não o teste.
- Depois de mexer em CSS/JS: `npm run build && npm test` e confira capturas dos formatos (`docs/screenshots`, `docs/states`). Na dúvida, teste no emulador Android 6 (`docs/android6`); Chromium desktop não prova Chrome 44.

## Convenções

- **kebab-case** em pastas e arquivos de `src/`; um componente por pasta com `index.jsx`, importado pela pasta (`import Seal from '../seal'`).
- **Sass indentado** (`.sass`), nunca `.css`.
- **i18n:** todo texto estático passa por `t()` com a chave em inglês; `src/i18n.js` precisa ter en, pt, es, it, de, nl para cada chave. Datas por idioma ficam em `util/date.js` (tabela própria), não em `t()`.
- Variáveis novas em `snake_case`, lidas só em `use-settings.js` (e declaradas via `useTemplateVal`, para o manifesto enxergar).
- **Versões exatas** em `package.json` (nada de `^`/`~`); `.npmrc` mantém `ignore-scripts=true` e `min-release-age=3`.
- Logo: só o do operador (upload → URL, 8 s); não há logo DSPLAY embutido nas redes.
- Testes de lógica ficam ao lado do arquivo (`*.test.js`); o smoke test do app mocka a lib.
- `public/dsplay-data.js` é só de dev; o `pack.mjs` o zera no zip e `test-assets/` não entra.
- Commits: título começa com emoji + resumo curto no imperativo. Sem commit/push/PR sem autorização do Alê.
- Ao mudar estrutura, variáveis ou comandos, atualize este arquivo e o README.

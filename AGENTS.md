# AGENTS.md — repositório de SITE NOVO (*.danielpro.dev)

Este repositório foi criado a partir de `danielcodemoz/site-template`. É um **site novo e estático**.
O Daniel autoriza-te a construir e **publicar** este site do início ao fim, sem pedir aprovação.

## Como se publica (não tens acesso ao servidor e não precisas)
1. Em `danielpro-site.json` põe o subdomínio: `{"subdominio": "<nome>"}` → `https://<nome>.danielpro.dev`.
   - Regra do nome: `^[a-z][a-z0-9-]{1,30}$`, sem hífen no fim. `mudar-isto` é ignorado.
   - Não podes usar nomes de sites que já existem (ex.: www, api, admin, willow, educare, simlab, portfolio, test...).
     Se o nome for recusado, o site não aparece: escolhe outro nome num novo PR.
   - Depois de publicado, **não mudes o subdomínio** (mudar não cria um segundo site).
2. Site estático (HTML/CSS/JS). `index.html` na raiz **ou** faz o build e faz commit de `dist/` com `dist/index.html`
   (se existir `dist/index.html`, é `dist/` que vai para o ar). Sem PHP, sem servidor, sem base de dados.
3. Abre o PR num ramo `codex/...` para `main`. O workflow `auto-merge-codex` faz squash-merge sozinho
   (também se o PR estiver em rascunho). Não alteres nem apagues esse workflow.
4. O servidor detecta o repo e publica: o **primeiro** site aparece em ~2–5 minutos (cria HTTPS), as actualizações em ~1–3 minutos.
5. Verifica: `curl -sI https://<nome>.danielpro.dev` e `curl -s https://<nome>.danielpro.dev | head`.
   Se ainda mostrar "em breve" ou não resolver, espera 2 minutos e volta a verificar (até ~10 minutos).

## Regras
- O repo tem de continuar **público** (o servidor só lê repos públicos).
- Não ponhas no git: `.exe`, `.zip`, `.msi`, `.apk`, vídeos, ficheiros grandes, `.env`, chaves, palavras-passe ou tokens.
- Downloads grandes: links para ficheiros públicos (ex.: assets de uma GitHub Release de um repo público). Não tens acesso ao servidor.
- Links relativos ou absolutos ao próprio site; sem links partidos; funciona no telemóvel e no computador.
- Não mexas em nenhum outro repositório nem em nenhum outro site. Não faças force push.
- Língua por defeito: português de Moçambique.

## Sites estáticos que já existem (fora deste template)
- Sites antigos de fora do template (ex.: speeddisc, folderx, youtubedownloader) publicam-se com `sudo -n dots-static-register` no servidor (só o Dots, via `ssh contabo-codex`): regista-se uma vez (`dots-static-register <nome> --repo danielcodemoz/<repo> --target /var/www/<pasta> [--subdir <pasta>] --preserve download/ --dry-run`, depois sem `--dry-run`) e a seguir cada merge em `main` vai para o ar em ~2 min; manual: `sudo -n dots-deploy <nome> [commit]` / `sudo -n dots-rollback <nome>`. Recusa sites de produção. **Não é preciso para repos criados a partir deste template.**

## Reportar no fim
Link do site, último commit publicado (`git rev-parse --short HEAD` em main), URL do PR, páginas/secções,
o que verificaste (saída do curl) e o que ficou por fazer.

## Desenvolvimento local

Instala com `npm ci`, lança com `npm run dev` e verifica com `npm run build` e `npm test`. Para o Playwright, instala o Chromium com `npx playwright install chromium` ou define `CHROMIUM_PATH` para uma instalação existente. Faz commit do `dist/` gerado, que é a pasta servida pelo Danielpro.

## Verificar o worker PDF publicado

Após o merge de qualquer mudança no motor ou no build, abre o site publicado, converte o PDF de exemplo para texto e confirma que o resultado descarrega. No separador de rede do Chromium, verifica que o pedido `pdf.worker.min-*.js` responde `200` com `Content-Type: application/javascript` ou `text/javascript` e confirma que a consola não mostra erros. Mantém a extensão `.js` do worker no Vite para a tabela MIME do nginx. Faz esta verificação também em produção porque o Vite Preview serve `.mjs` com o MIME correcto.

A mesma verificação pode correr com `VERSA_DEPLOYMENT_URL=https://versa.danielpro.dev npm test -- tests/deployment.spec.ts`.

## Handoff: contrato de acessibilidade do shell SPA (`claude/spa-a11y-shell`)

- O `index.html` estático continua a ser um shell (`<div id="app">`), mas agora o `<noscript>` traz `header`, `main`, `h1` e links, em PT com a frase em inglês. A app, depois de renderizar (`src/main.ts`), já tinha um único `h1`, `banner`/`main`/`contentinfo`, `nav` com nome, skip link e controlos com nome; passou a estar coberta por testes.
- `tests/a11y-shell.spec.ts` fixa o contrato: noscript, um `h1`, landmarks, sem controlos sem nome, hierarquia de títulos, axe (WCAG 2.2 AA + best-practice, claro e escuro), foco visível ao tabular, fluxo de converter só com teclado (skip link → escolher → converter → descarregar), interruptores de tema/idioma e layout a 390px (sem scroll horizontal, alvos ≥ 24px).
- Correcções de CSS: `.text-link` e `.hero-bottom a` com `min-height:32px` (alvos de toque a 390px). Motores de conversão intocados.
- Conhecido, fora deste âmbito: `tests/editor.spec.ts › fills AcroForm fields and extracts selected pages` falha também em `main` (nome do ficheiro extraído sai `download`).
- Correr: `npm ci && npm run build && CHROMIUM_PATH=<chromium> npm test` (ou só `npx playwright test tests/a11y-shell.spec.ts`). Faz commit do `dist/` gerado.

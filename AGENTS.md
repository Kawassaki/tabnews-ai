# AGENTS.md

## Visão geral

O `tabnews-ai` é uma implementação do https://tabnews.com.br feita com agentes de IA.

## Stack

- Next.js (App Router), React, JavaScript (sem TypeScript)
- Node.js 26: fixado em `engines.node` no `package.json` (o CI lê dali via `node-version-file`) e no `.nvmrc` (use `nvm use`)

## Comandos

- `npm run dev`: servidor de desenvolvimento na porta 8000
- `npm run services:up`: sobe o Postgres 19.0 local no Docker (`infra/compose.yaml`, container `postgres-dev`, porta 5432) e espera ele ficar pronto
- `npm run services:stop` / `npm run services:down`: para / remove o container do Postgres (os dados ficam no volume `postgres-data`)
- `npm run build` / `npm start`: build e servidor de produção (porta 8000)
- `npm test`: sobe o Postgres, faz o build, sobe o servidor de produção na porta 8001 (com as variáveis do `.env.development`), roda os testes com Vitest (`tests/`) e desliga o servidor no fim
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica se os arquivos estão formatados com Prettier

## Ambiente

- O projeto roda em GitHub Codespaces. O proxy do Codespaces reescreve o header `Origin`, por isso o `next.config.mjs` libera `localhost:8000` em `serverActions.allowedOrigins`.
- Credenciais do banco local ficam em `.env.development` (apenas para desenvolvimento, versionado de propósito).

## Testes

- Toda rota (páginas e `app/api/`) precisa de um teste E2E em `tests/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `tests/api/v1/status.test.js`).
- O teste E2E faz requisições HTTP ao servidor de verdade (`inject("baseUrl")`), que usa o banco Postgres de verdade. Não use mocks do servidor nem do banco.

## Convenções

- Textos de UI, mensagens de commit e conversa em português.
- Lint com ESLint (`eslint.config.mjs`), seguindo a configuração oficial do Next.js (`eslint-config-next/core-web-vitals`), mais as regras recomendadas do `@vitest/eslint-plugin` nos arquivos `tests/**/*.test.js`. O `next lint` não existe mais no Next.js 16; use `npm run lint`.
- Formatação com Prettier, usando as opções padrão (`.prettierrc` vazio). O `eslint-config-prettier` desliga as regras de estilo do ESLint para não conflitarem com o Prettier.
- Antes de concluir uma alteração, rode `npm run format` e `npm run lint` e garanta que não há erros.
- Siga o GitHub Flow: antes de começar qualquer alteração, atualize a `main` (`git switch main && git pull`) e crie uma branch a partir dela. Nunca faça commit direto na `main`; toda alteração entra por Pull Request.
- Depois do merge do PR, apague a branch remota e a local (ex.: `git push origin --delete <branch>`, `git switch main && git pull` e `git branch -d <branch>`).
- Hook de pre-commit com Husky (`.husky/pre-commit`) e lint-staged (config em `package.json`): roda `eslint --fix` e `prettier --write` nos arquivos em stage e bloqueia o commit se houver erro. Ele é instalado pelo script `prepare` no `npm install`.

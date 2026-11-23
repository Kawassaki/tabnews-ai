# AGENTS.md

## Visão geral

O `tabnews-ai` é uma implementação do https://tabnews.com.br feita com agentes de IA.

## Stack

- Next.js (App Router), React, JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento na porta 8000
- `npm run build` / `npm start`: build e servidor de produção (porta 8000)
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica se os arquivos estão formatados com Prettier

## Ambiente

- O projeto roda em GitHub Codespaces. O proxy do Codespaces reescreve o header `Origin`, por isso o `next.config.mjs` libera `localhost:8000` em `serverActions.allowedOrigins`.

## Convenções

- Textos de UI, mensagens de commit e conversa em português.
- Lint com ESLint (`eslint.config.mjs`), seguindo a configuração oficial do Next.js (`eslint-config-next/core-web-vitals`). O `next lint` não existe mais no Next.js 16; use `npm run lint`.
- Formatação com Prettier, usando as opções padrão (`.prettierrc` vazio). O `eslint-config-prettier` desliga as regras de estilo do ESLint para não conflitarem com o Prettier.
- Antes de concluir uma alteração, rode `npm run format` e `npm run lint` e garanta que não há erros.

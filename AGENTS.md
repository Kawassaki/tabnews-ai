# AGENTS.md

## Visão geral

O `tabnews-ai` é uma implementação do https://tabnews.com.br feita com agentes de IA.

## Stack

- Next.js (App Router), React, JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento na porta 8000
- `npm run build` / `npm start`: build e servidor de produção (porta 8000)

## Ambiente

- O projeto roda em GitHub Codespaces. O proxy do Codespaces reescreve o header `Origin`, por isso o `next.config.mjs` libera `localhost:8000` em `serverActions.allowedOrigins`.

## Convenções

- Textos de UI, mensagens de commit e conversa em português.

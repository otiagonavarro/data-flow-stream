<p align="center">
  <img src="assets/logo.svg" alt="DataFlow Manager" width="120" />
</p>

<h1 align="center">DataFlow Manager</h1>

<p align="center">
  SaaS para gestão de pipelines de ingestão de dados: configure conectores, monitore execuções e garanta a qualidade dos dados em um único lugar.
</p>

---

## Visão geral

O **DataFlow Manager** é uma interface web para times de dados orquestrarem a ingestão de diferentes fontes (bancos relacionais, NoSQL, APIs, planilhas, object storage, streaming) para destinos analíticos (BigQuery, Snowflake, Delta Lake, S3/GCS...), com observabilidade de execuções, regras de qualidade e alertas.

> **Status:** protótipo de front-end. Os dados exibidos vêm de mocks em `src/lib/mock-data.ts`; ainda não há backend, autenticação real nem persistência.

## Funcionalidades

| Módulo | Rota | Descrição |
| --- | --- | --- |
| Landing page | `/` | Apresentação do produto |
| Autenticação | `/login`, `/signup`, `/forgot-password` | Telas de login, cadastro e recuperação de senha |
| Dashboard | `/app` | KPIs (pipelines ativos, com erro, linhas ingeridas, taxa de sucesso, tempo médio) e gráficos de volume |
| Conectores | `/app/connectors` | Catálogo de conectores disponíveis, em beta ou futuros |
| Origens | `/app/sources` | Fontes de dados configuradas |
| Destinos | `/app/destinations` | Destinos de dados configurados |
| Pipelines | `/app/pipelines`, `/app/pipelines/$id` | Lista e detalhe de pipelines (visão geral, execuções, qualidade, configuração) |
| Execuções | `/app/executions` | Histórico de execuções com linhas lidas, escritas e rejeitadas |
| Qualidade | `/app/quality` | Regras e indicadores de qualidade de dados |
| Alertas | `/app/alerts` | Falhas, atrasos, variações de volume, erros de schema e violações de SLA |
| Configurações | `/app/settings` | Configurações do workspace |

### Conectores suportados (mock)

PostgreSQL · MySQL · MariaDB · SQL Server · MongoDB · BigQuery · Snowflake · Google Sheets · REST API · Amazon S3 · Google Cloud Storage · Kafka · Delta Lake

Tipos de carga: `full`, `incremental` e `cdc`. Estratégias de escrita: `append`, `overwrite` e `merge`.

## Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (React 19 + SSR) com [TanStack Router](https://tanstack.com/router) (roteamento baseado em arquivos)
- **Dados no cliente:** TanStack Query
- **UI:** Tailwind CSS v4, [shadcn/ui](https://ui.shadcn.com) (Radix UI), lucide-react
- **Gráficos:** Recharts
- **Formulários:** React Hook Form + Zod
- **Build:** Vite 7 via `@lovable.dev/vite-tanstack-config`
- **Deploy:** Cloudflare Workers (`wrangler.jsonc`)
- **Qualidade de código:** TypeScript, ESLint e Prettier

## Como rodar

Pré-requisitos: Node.js 20+ e npm (o repositório também tem `bun.lockb`, se você preferir Bun).

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento
npm run dev

# build de produção
npm run build

# servir o build localmente
npm run preview
```

### Scripts

| Script | Descrição |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento do Vite |
| `npm run build` | Gera o build de produção |
| `npm run build:dev` | Gera o build em modo development |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Roda o ESLint |
| `npm run format` | Formata o código com Prettier |

## Estrutura do projeto

```
src/
├── components/
│   ├── ui/              # componentes shadcn/ui
│   ├── AppLayout.tsx    # layout da área logada (sidebar + header)
│   ├── ConnectorIcon.tsx
│   └── StatusBadge.tsx
├── hooks/               # hooks compartilhados
├── lib/
│   ├── mock-data.ts     # tipos de domínio e dados mockados
│   ├── format.ts        # helpers de formatação
│   └── utils.ts
├── routes/              # rotas (file-based routing)
│   ├── __root.tsx
│   ├── index.tsx        # landing page
│   ├── login.tsx / signup.tsx / forgot-password.tsx
│   ├── app.tsx          # layout de /app
│   └── app.*.tsx        # páginas da aplicação
├── routeTree.gen.ts     # gerado automaticamente pelo TanStack Router (não editar)
├── router.tsx
└── styles.css
```

> `vite.config.ts` usa `@lovable.dev/vite-tanstack-config`, que já inclui os plugins do TanStack Start, React, Tailwind, tsconfig paths e Cloudflare. Não adicione esses plugins manualmente.

## Próximos passos

- [ ] Backend e API para persistir conectores, pipelines e execuções
- [ ] Autenticação real
- [ ] Execução de pipelines e coleta de métricas reais
- [ ] Envio de alertas (e-mail, Slack, webhook)

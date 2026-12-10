# Stack e arquitetura

## Tecnologias adotadas e versões

O projeto usará as tecnologias e versões abaixo. A seleção adota as versões estáveis mais recentes verificadas em 9 de dezembro de 2026, incluindo a versão LTS mais recente do Node.js.

| Tecnologia | Versão | Fonte oficial |
| --- | --- | --- |
| Node.js | `26.15.0` LTS | [Node.js](https://nodejs.org/en/blog/release/v26.15.0/) |
| TypeScript | `7.0.2` | [npm](https://www.npmjs.com/package/typescript/v/7.0.2) |
| NestJS (`@nestjs/core`) | `12.6.3` | [npm](https://www.npmjs.com/package/@nestjs/core/v/12.6.3) |
| PostgreSQL | `19.0` | [PostgreSQL](https://www.postgresql.org/support/versioning/) |
| pnpm | `12.28.0` | [npm](https://www.npmjs.com/package/pnpm/v/12.28.0) |
| React e React DOM | `19.3.1` | [React](https://github.com/react/react/releases/tag/v19.3.1) |
| Vite | `8.4.2` | [npm](https://www.npmjs.com/package/vite/v/8.4.2) |
| Docker Compose (D068) | `5.8.1` | [Docker](https://github.com/docker/compose/releases/tag/v5.8.1) |

## 1. Arquitetura e stack do backend

- **D070 — Arquitetura:** monólito modular, com limites claros e responsabilidades independentes entre módulos.
- **D071 — Banco de dados:** PostgreSQL.
- **D075 — Comunicação frontend/backend:** frontend e backend separados por API REST.
- **D076 — Backend:** TypeScript e NestJS.
- **D078 — Persistência:** Drizzle ORM para acesso ao PostgreSQL e gerenciamento de migrations.
- **D079 — Tarefas assíncronas:** filas persistentes no PostgreSQL, com novas tentativas e recuperação de falhas.
- **D080 — Repositório:** monorepo simples com pnpm Workspaces, compartilhando tipos, contratos e configurações.
- **D081 — Arquitetura interna:** Clean Architecture com DDD pragmático, separando domínio, aplicação e infraestrutura.
- **D082 — Testes:** unitários e de integração, priorizando regras de negócio, transações e integridade financeira. E2E não foi selecionado como requisito.
- **D086 — Contrato de API:** abordagem contract-first com OpenAPI e geração automática do cliente TypeScript.
- **D087 — Comunicação interna:** serviços públicos para operações síncronas e eventos de domínio para efeitos secundários.
- **D088 — Eventos confiáveis:** Transactional Outbox, persistindo eventos na mesma transação das operações de negócio.
- **D089 — Idempotência:** todas as operações de escrita e o processamento de eventos.
- **D090 — Concorrência:** controle otimista por versionamento, com bloqueios transacionais quando necessários à integridade financeira.

## 2. Modelo financeiro e integridade dos dados

- **D072 — Contabilidade:** partidas dobradas internamente, com interface que abstrai conceitos contábeis.
- **D073 — Saldos:** lançamentos contábeis como fonte da verdade; saldos derivados persistidos e reconstruíveis.
- **D074 — Imutabilidade:** lançamentos efetivados não são editados ou excluídos diretamente; edições e exclusões na interface geram lançamentos compensatórios.
- **D083 — Valores monetários:** armazenamento em centavos inteiros; precisão decimal nos cálculos proporcionais e percentuais.
- **D084 — Arredondamento:** método do maior resto, com critério determinístico de desempate.
- **D085 — Datas:** fuso horário configurável por instância, instantes em UTC e datas financeiras independentes de fuso horário.

### Invariantes decorrentes das decisões

- Débitos e créditos de cada operação contábil devem permanecer equilibrados.
- A soma das parcelas e das divisões proporcionais deve preservar o valor total em centavos.
- Saldos derivados devem poder ser reconstruídos a partir dos lançamentos.
- Agendamentos e projeções não devem alterar o saldo efetivo antes da liquidação.
- Transferências internas não constituem receitas ou despesas.
- Correções e restaurações de operações efetivadas devem respeitar a imutabilidade contábil.

## 3. Stack do frontend

- **D077 — Base:** React, Vite e TypeScript.
- **D095 — Estado:** TanStack Query para estado do servidor e Zustand para estado global do cliente.
- **D096 — Componentes:** shadcn/ui e Tailwind CSS.
- **D097 — Formulários:** React Hook Form com esquemas de validação derivados do OpenAPI e validações específicas de interface.
- **D098 — Navegação:** TanStack Router, rotas tipadas e protegidas, filtros representados na URL.
- **D113 — Tempo real:** Server-Sent Events (SSE) para comunicar alterações entre membros e invalidar consultas do TanStack Query.

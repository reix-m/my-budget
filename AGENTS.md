# My Budget

Aplicação de controle financeiro familiar em português brasileiro, com valores em reais (BRL).

## Comandos

Execute na raiz do repositório. Use o Node.js definido em `.node-version` e o pnpm definido em `packageManager` no `package.json` da raiz.

- `pnpm install --frozen-lockfile` — instala as dependências conforme o lockfile.
- `pnpm build` — compila a API e gera o build do frontend.
- `pnpm test` — roda os testes do workspace.
- `pnpm lint` — verifica o código JavaScript e TypeScript com ESLint e Prettier.
- `pnpm run prepare` — ativa os hooks locais do Husky quando o pnpm reutiliza uma instalação já atualizada.
- `pnpm --filter @my-budget/api build` — compila a API. Recompile após alterá-la.
- `pnpm --filter @my-budget/api start` — inicia a API compilada na porta 3000.
- `pnpm --filter @my-budget/api test` — roda os testes TypeScript em `apps/api/test` com Jest e gera o relatório de cobertura.
- `pnpm --filter @my-budget/web dev` — inicia o Vite. Abra o endereço mostrado no terminal.

## Projeto

- O monorepo usa pnpm Workspaces. A API NestJS fica em `apps/api` (`@my-budget/api`). O frontend React com Vite fica em `apps/web` (`@my-budget/web`).
- Consulte o [plano do MVP](_docs/plan.md) para as regras de produto e a [arquitetura](_docs/architecture.md) para as decisões técnicas.
- O projeto roda localmente sem banco de dados, Docker ou arquivo `.env`. PostgreSQL, Drizzle e Docker Compose estão previstos no plano.

## Regras de código

- Peça aprovação antes de adicionar qualquer dependência, inclusive de desenvolvimento.
- Registre cada dependência aprovada no `package.json` do pacote que a usa e atualize o `pnpm-lock.yaml` com o pnpm.
- Mantenha o TypeScript em modo estrito nos dois pacotes. Na API, use a extensão `.js` nos imports relativos entre módulos TypeScript.

## Regras financeiras

- Mantenha as regras financeiras na API.
- Use centavos inteiros para valores, datas de calendário para pagamentos e vencimentos e instantes em UTC para auditoria.
- Calcule os saldos a partir dos lançamentos contábeis.
- Grave todas as etapas de cada transferência ou liquidação em uma única transação.
- Impeça liquidações duplicadas em tentativas repetidas ou concorrentes.
- Registre correções com lançamentos compensatórios.

## Verificação

- Rode `pnpm test` e `pnpm build` antes de concluir mudanças de código. Atualmente, só a API tem um script de teste.
- Ao alterar a interface, verifique o fluxo afetado no navegador com o Vite em execução.
- Escreva os nomes dos testes em inglês, no formato `when ... should ...`.
- Adicione ou ajuste testes quando uma mudança de comportamento ou correção deixar um caso relevante sem cobertura.
- Em regras financeiras, cubra falhas parciais e tentativas repetidas ou concorrentes quando afetarem a consistência dos dados.

## Documentos
- `_docs/process.md` - como o trabalho é organizado

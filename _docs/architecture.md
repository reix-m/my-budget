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
| Docker Compose | `5.8.1` | [Docker](https://github.com/docker/compose/releases/tag/v5.8.1) |

## Backend e implantação

- Monorepo com pnpm Workspaces para frontend, backend e contratos compartilhados. A aplicação NestJS é um monólito modular com API REST, com separação entre regras de negócio, aplicação e persistência.
- PostgreSQL com Drizzle ORM e migrations versionadas. Docker Compose executa o frontend, a API e o banco com volume persistente.
- A instância recebe os segredos por configuração externa e gera backups periódicos do PostgreSQL em armazenamento local. O procedimento de restauração deve ser testado em uma instância isolada.

## Integridade financeira

- Valores em BRL são armazenados em centavos inteiros. Instantes de auditoria são registrados em UTC e datas de pagamento e vencimento são datas de calendário.
- Operações efetivadas são registradas em partidas dobradas. Os lançamentos contábeis são a fonte da verdade para os saldos, que podem ser recalculados a partir deles.
- Transferências gravam a saída e a entrada na mesma transação. Correções preservam os lançamentos originais e registram compensações com autor, instante e valores anteriores e posteriores.
- Compras ficam vinculadas à fatura escolhida. O pagamento integral grava o débito da conta, o reconhecimento das despesas por categoria e a mudança de estado da fatura na mesma transação. Repetições ou pagamentos concorrentes devem resultar em uma única liquidação.
- O desfazimento de um pagamento grava a compensação financeira e reabre a fatura na mesma transação. Os relatórios e o orçamento refletem o efeito da correção no pagamento original.
- Testes unitários e de integração cobrem lançamentos balanceados, transferências atômicas, correções e liquidação de faturas.

## Frontend

- React, TypeScript e Vite na aplicação web. TanStack Router organiza as rotas protegidas e TanStack Query gerencia as consultas à API.
- shadcn/ui e Tailwind CSS compõem a interface responsiva, com rótulos, contraste legível e suporte à navegação por teclado.

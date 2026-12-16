# My Budget

Aplicação de controle financeiro familiar. O monorepo reúne a API NestJS em `apps/api` e o frontend React com Vite em `apps/web`.

## Desenvolvimento

Com Node.js 26.15.0 e pnpm 12.28.0, execute na raiz do repositório.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
```

Após o build, execute `pnpm --filter @my-budget/api start` para iniciar a API na porta 3000. Em outro terminal, execute `pnpm --filter @my-budget/web dev` e abra o endereço mostrado pelo Vite.

## Instalação local com Docker Compose

Na primeira instalação, crie a senha do PostgreSQL em um arquivo fora do repositório.

```sh
export DB_PASSWORD_FILE="$HOME/.config/my-budget/db_password"
(umask 077 && mkdir -p "$(dirname "$DB_PASSWORD_FILE")" && set -C && openssl rand -hex 32 > "$DB_PASSWORD_FILE")
docker compose up -d --build
```

Acesse o frontend em http://localhost:5173. A API aplica as migrations antes de escutar na porta 3000. Para consultar o histórico, execute:

```sh
docker compose exec db psql -U my_budget -d my_budget -c 'TABLE drizzle.__drizzle_migrations'
```

Execute `docker compose down` para parar a instalação e preservar o banco. Ao iniciar outra sessão, exporte `DB_PASSWORD_FILE` com o caminho da mesma senha.

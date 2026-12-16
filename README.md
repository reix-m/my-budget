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

FROM node:26.15.0-bookworm-slim AS base
WORKDIR /app
RUN npm install --global pnpm@12.28.0
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
RUN HUSKY=0 pnpm install --frozen-lockfile

FROM base AS api
COPY apps/api apps/api
RUN pnpm --filter @my-budget/api build
CMD ["pnpm", "--filter", "@my-budget/api", "start"]

FROM base AS web
COPY apps/web apps/web
RUN pnpm --filter @my-budget/web build
CMD ["pnpm", "--filter", "@my-budget/web", "exec", "vite", "preview", "--host", "0.0.0.0", "--port", "5173"]

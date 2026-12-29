FROM node:24-trixie AS development
LABEL authors="Catadev"

WORKDIR /kaikibot
COPY package*.json ./
COPY KaikiWA-Types ./KaikiWA-Types
RUN HUSKY=0 npm ci --include=dev

COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src
COPY external/fastfetch.jsonc ./external/
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && exec npm run dev"]

FROM development AS build
RUN npm run build && npm prune --omit=dev

FROM node:24-trixie-slim AS production
LABEL authors="Catadev"

WORKDIR /kaikibot
ENV NODE_ENV=production
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates openssl git fastfetch && \
    rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY --from=build /kaikibot/node_modules ./node_modules
COPY --from=build /kaikibot/dist ./dist
COPY --from=build /kaikibot/prisma ./prisma
COPY --from=build /kaikibot/external ./external

CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && exec node dist/index.js --color"]

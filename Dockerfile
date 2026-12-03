FROM --platform=$BUILDPLATFORM node:24-alpine AS web-build
WORKDIR /src

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/version-info ./packages/version-info
COPY web/package.json ./web/package.json
RUN corepack enable && pnpm --filter @imput/cobalt-web... install --frozen-lockfile

COPY web ./web
# The prerendered version.json reads these three files from the upstream checkout.
ARG COBALT_REVISION=a636575b09de1fc55d9b8cd98cac88f5f2f16b42
RUN mkdir -p .git/logs && \
    printf 'ref: refs/heads/main\n' > .git/HEAD && \
    printf '0000000000000000000000000000000000000000 %s\n' "$COBALT_REVISION" > .git/logs/HEAD && \
    printf '[remote "origin"]\n\turl = https://github.com/imputnet/cobalt.git\n' > .git/config
RUN WEB_DEFAULT_API=/api pnpm --filter @imput/cobalt-web build

FROM ghcr.io/imputnet/cobalt:11.7.1@sha256:28540f81d2cffbd9d089c08438e39a7689a7cee7e9a5b0f60de93a22d19f5dbe
WORKDIR /app
COPY --from=web-build /src/web/build ./web/build
COPY web/LICENSE ./web/LICENSE
COPY api/src/cobalt.js ./src/cobalt.js
COPY docker/start.mjs ./start.mjs
USER node
EXPOSE 9000 9001
CMD ["node", "start.mjs"]

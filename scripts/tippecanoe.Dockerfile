# tippecanoe (vector tiles → PMTiles) has no Windows build, so the build scripts run it in Docker.
# Build once:  docker build -t riverwatch-atlas-th/tippecanoe -f scripts/tippecanoe.Dockerfile scripts
FROM debian:bookworm-slim AS build
ARG TIPPECANOE_VERSION=2.79.0
RUN apt-get update && apt-get install -y --no-install-recommends build-essential git ca-certificates libsqlite3-dev zlib1g-dev \
 && git clone --depth 1 --branch ${TIPPECANOE_VERSION} https://github.com/felt/tippecanoe.git /src \
 && make -C /src -j"$(nproc)" && make -C /src install

FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends libsqlite3-0 zlib1g && rm -rf /var/lib/apt/lists/*
COPY --from=build /usr/local/bin/tippecanoe /usr/local/bin/tile-join /usr/local/bin/tippecanoe-decode /usr/local/bin/
WORKDIR /work

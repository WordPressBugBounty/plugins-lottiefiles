# Build the matching JS bindings and software renderer without Lottie expressions.
FROM rust:1.94-bookworm AS wasm
RUN apt-get update && apt-get install -y --no-install-recommends clang-16 libclang-16-dev && rm -rf /var/lib/apt/lists/*
WORKDIR /upstream
RUN git init && git remote add origin https://github.com/LottieFiles/dotlottie-web.git && \
    git fetch --depth=1 origin fa48788eb7d16887fe38b783da14fb6e394c2f63 && git checkout --detach FETCH_HEAD && \
    git submodule update --init --recursive --depth=1 packages/web/dotlottie-rs
WORKDIR /upstream/packages/web
COPY Cargo.lock dotlottie-rs/dotlottie-rs/Cargo.lock
RUN rustup target add wasm32-unknown-unknown && \
    cargo install --locked wasm-bindgen-cli --version "$(sed -n '/^name = "wasm-bindgen"$/{n;s/version = "\(.*\)"/\1/p;}' dotlottie-rs/dotlottie-rs/Cargo.lock)"
# Use the upstream release containing the Lottie and font parser security fixes.
RUN git -C dotlottie-rs/dotlottie-rs/deps/thorvg fetch --depth=1 origin 47658a80842f3b3182aded036190edf459beabe7 && \
    git -C dotlottie-rs/dotlottie-rs/deps/thorvg checkout --detach FETCH_HEAD
# dotlottie-rs 0.1.60 lists ThorVG source directories explicitly. In 1.1.4
# the loaders moved to modules, with the bundled image codecs under static/.
RUN sed -i -e 's|src/loaders/|src/modules/|g' \
    -e 's|src/modules/jpg|src/modules/jpg/static|g' \
    -e 's|src/modules/png|src/modules/png/static|g' \
    -e 's|src/modules/webp|src/modules/webp/static|g' \
    -e 's|1\.1\.3|1.1.4|g' dotlottie-rs/dotlottie-rs/build.rs
COPY thorvg-asset-resolver.patch /tmp/
RUN git -C dotlottie-rs apply /tmp/thorvg-asset-resolver.patch
RUN make wasm WASM_CC=clang-16 WASM_CXX=clang++-16 WASM_FEATURES_COMMON=tvg,tvg-cpu,tvg-png,tvg-jpg,tvg-webp,tvg-ttf,tvg-otf,dotlottie,theming,wasm-bindgen-api

FROM node:24-bookworm-slim AS js
WORKDIR /upstream
COPY --from=wasm /upstream/packages/web/src ./src
RUN mkdir /output && npx --yes esbuild@0.25.12 src/dotlottie.ts --bundle --format=esm --target=es2020 \
    --define:__PACKAGE_VERSION__='"0.83.2"' --define:__PACKAGE_NAME__='"@lottiefiles/dotlottie-web"' \
    --outfile=/output/dotlottie.mjs && cp src/core/dotlottie-player.wasm /output/
COPY --from=wasm /upstream/LICENSE /output/LICENSE-web.txt
COPY --from=wasm /upstream/packages/web/dotlottie-rs/LICENSE /output/LICENSE-runtime.txt
COPY --from=wasm /upstream/packages/web/dotlottie-rs/dotlottie-rs/deps/thorvg/LICENSE /output/LICENSE-thorvg.txt
FROM scratch
COPY --from=js /output/ /

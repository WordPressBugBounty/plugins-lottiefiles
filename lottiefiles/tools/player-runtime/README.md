# Building the playback runtime

The WordPress renderer uses the software backend of dotLottie Web 0.83.2. The Dockerfile pins the upstream dotLottie Web commit and its dotlottie-rs submodule. It replaces the bundled ThorVG revision with the upstream 1.1.4 security release for the Lottie and font parsers. Cargo.lock records the Rust dependency versions used by the shipped renderer. Cargo builds with default features disabled and an explicit list of image, font, archive and rendering features. This excludes the expression engine. The generated JavaScript bindings must match the WebAssembly file.

From the repository root, regenerate the vendored pair with Docker Buildx:

```sh
docker buildx build --output type=local,dest=src/vendor/dotlottie tools/player-runtime
```

Install the dependencies using pnpm 9.4 and run `pnpm build` to compile the WordPress assets. Webpack always resolves the player to the vendored JavaScript and emits its matching WASM beside the plugin bundles. In an installed plugin ZIP, the same WASM bytes can be copied from `build/dotlottie-player.*.wasm` back to `src/vendor/dotlottie/dotlottie-player.wasm` for rebuilding.

Upstream source and licenses are available in [dotLottie Web](https://github.com/LottieFiles/dotlottie-web/tree/fa48788eb7d16887fe38b783da14fb6e394c2f63) and alongside the vendored files.

// Package the same files for WP-CLI, the WordPress installer and the release workflow.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('node:child_process');
const { parseEnv } = require('node:util');
const JSZip = require('jszip');

function buildRelease() {
  if (!fs.existsSync('.env.production')) throw new Error('Configure .env.production before packaging a release.');
  const { GRAPHQL_URL } = parseEnv(fs.readFileSync('.env.production', 'utf8'));
  const endpoint = URL.parse(GRAPHQL_URL);
  if (!endpoint || endpoint.protocol !== 'https:' || endpoint.username || endpoint.password ||
      endpoint.hostname.replace(/\.$/, '') === 'graphql.lottiefiles.dev') {
    throw new Error('Set GRAPHQL_URL in .env.production to the production HTTPS endpoint before packaging a release.');
  }
  // Rebuild here so an old development bundle cannot be published from a maintainer's checkout.
  execFileSync('pnpm', ['run', 'build'], {
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'production' },
  });
}

async function packagePlugin() {
  const args = process.argv.slice(2);
  const testBuild = args.length === 1 && args[0] === '--test';
  if (args.length && !testBuild) throw new Error('Usage: node tools/package-plugin.cjs [--test]');
  if (!testBuild) buildRelease();
  const zip = new JSZip();
  const plugin = zip.folder('lottiefiles');
  function add(file) {
    if (fs.statSync(file).isDirectory()) {
      for (const child of fs.readdirSync(file).sort()) add(path.join(file, child));
    } else if (!file.endsWith('.map') && !path.basename(file).startsWith('.')) {
      plugin.file(file, fs.readFileSync(file));
    }
  }

  const wasm = fs.readdirSync('build').filter(file => /^dotlottie-player\.[a-f0-9]+\.wasm$/.test(file));
  if (wasm.length !== 1 || !fs.existsSync('build/frontend-helper.js')) {
    throw new Error('Build the plugin before creating the installation ZIP.');
  }
  for (const item of [
    'host.php',
    'uninstall.php',
    'readme.txt',
    'license.txt',
    'build',
    'src',
    'tools/player-runtime',
    'tools/package-plugin.cjs',
    'tools/ui-kit-styles.js',
    'tools/playback.test.cjs',
    'webpack.config.js',
    'package.json',
    'pnpm-lock.yaml',
    'postcss.config.js',
    'tailwind.config.js',
    'tsconfig.json',
  ])
    add(item);
  // WordPress.org distributions use visible filenames for build configuration.
  plugin.file('babel.config.json', fs.readFileSync(fs.existsSync('.babelrc') ? '.babelrc' : 'babel.config.json'));
  plugin.file('browserslist', fs.readFileSync(fs.existsSync('.browserslistrc') ? '.browserslistrc' : 'browserslist'));
  // The build already contains these bytes under their cache-busted filename.
  plugin.remove('src/vendor/dotlottie/dotlottie-player.wasm');
  fs.mkdirSync('@lottiefiles', { recursive: true });
  fs.writeFileSync(
    testBuild ? '@lottiefiles/plugin-wordpress-test.zip' : '@lottiefiles/plugin-wordpress.zip',
    await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }),
  );
}
packagePlugin().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

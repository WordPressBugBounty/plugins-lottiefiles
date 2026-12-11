const fs = require('node:fs');
const postcss = require('postcss');

// The pinned UI kit emits its CSS as string literals followed by styleInject().
// Serve those styles through WordPress so the editor iframe receives them too.
function splitBundle(source) {
  const sheets = [];
  const javascript = source.replace(/^var (\w+[\w$]*) = (".*");\r?\nstyleInject\(\1\);$/gmu, (_, _name, literal) => {
    sheets.push(JSON.parse(literal));
    return '';
  });
  if (!sheets.length || /^\s*styleInject\(/mu.test(javascript)) {
    throw new Error('The UI kit CSS format changed. Check its styles before building the editor.');
  }
  return { javascript, css: sheets.join('\n') };
}

module.exports = function uiKitStyles(source) {
  return splitBundle(source).javascript;
};

module.exports.uiKit = splitBundle(fs.readFileSync(require.resolve('@lottiefiles/react-ui-kit'), 'utf8'));

module.exports.addUiKitStyles = function addUiKitStyles({ addBase }) {
  const stylesheet = postcss.parse(module.exports.uiKit.css);
  // The UI kit references local fonts that are absent from its published package.
  stylesheet.walkAtRules('font-face', rule => rule.remove());
  const animations = new Map();
  stylesheet.walkAtRules('keyframes', rule => {
    const name = 'lf-kit-' + rule.params;
    animations.set(rule.params, name);
    rule.params = name;
  });
  stylesheet.walkDecls(/^(?:-webkit-)?animation(?:-name)?$/u, declaration => {
    declaration.value = declaration.value.replace(/[\w-]+/gu, word => animations.get(word) || word);
  });
  addBase(stylesheet.nodes);
};

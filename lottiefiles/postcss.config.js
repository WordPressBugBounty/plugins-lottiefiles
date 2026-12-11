/**
 * Copyright 2022 Design Barn Inc.
 */

const pickerStyles = require.resolve('vanilla-picker/dist/vanilla-picker.csp.css');

module.exports = {
  plugins: [
    require('tailwindcss'),
    require('autoprefixer'),
    require('postcss-preset-env')({
      stage: 3,
      features: {
        'nesting-rules': true,
      },
    }),
    {
      postcssPlugin: 'lottiefiles-editor-styles',
      OnceExit(root, { result }) {
        const file = result.opts.from;
        if (file !== pickerStyles && !/[/\\]src[/\\](?:gutenberg-block|components)[/\\]/u.test(file)) return;

        // Scope the generated Tailwind reset as well as our own selectors, without raising specificity.
        const scope = ':where(.lottiefiles-ui)';
        const rootOrChild = ':where(.lottiefiles-ui, .lottiefiles-ui *)';
        root.walkRules(rule => {
          if (rule.parent.type === 'atrule' && rule.parent.name.endsWith('keyframes')) return;
          rule.selectors = rule.selectors.map(selector => {
            if (['html', 'body', ':root'].includes(selector)) return scope;
            // A class may be on the wrapper. Keep sibling combinators under it so they cannot reach editor siblings.
            if (selector.startsWith('.') && !/[+~]/u.test(selector)) return rootOrChild + selector;
            return `${scope} ${selector}`;
          });
        });
      },
    },
  ],
};

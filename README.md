# @front-factory/stylelint-config

[![npm](https://flat.badgen.net/npm/v/@front-factory/stylelint-config)](https://www.npmjs.com/package/@front-factory/stylelint-config)
[![Downloads](https://flat.badgen.net/npm/dt/@front-factory/stylelint-config)](https://www.npmjs.com/package/@front-factory/stylelint-config)
[![CI](https://github.com/front-factory/stylelint-config/actions/workflows/publish.yml/badge.svg)](https://github.com/front-factory/stylelint-config/actions/workflows/publish.yml)
[![License](https://flat.badgen.net/npm/license/@front-factory/stylelint-config)](LICENSE.md)

> One Stylelint config for CSS, SCSS and Vue: best practices and a consistent, auto-fixable code style.

- **Zero config**: extend it, nothing else to set up.
- **Lint and format**: [`stylelint-config-standard-scss`](https://www.npmjs.com/package/stylelint-config-standard-scss) rules, best practices (no `!important`, modern Sass modules…) and a complete code style powered by [Stylelint Stylistic](https://github.com/stylelint-stylistic/stylelint-stylistic). No Prettier needed.
- **CSS, SCSS and Vue** `<style>` blocks in a single config.

## Quick Start

```sh
npm install -D stylelint @front-factory/stylelint-config
```

Create `stylelint.config.js`:

```js
export default {
    extends: [
        '@front-factory/stylelint-config'
    ]
};
```

Add the scripts to `package.json`:

```json
{
    "scripts": {
        "lint:css": "stylelint \"**/*.{css,scss,vue}\"",
        "lint:css:fix": "stylelint --fix \"**/*.{css,scss,vue}\""
    }
}
```

## What's Included

| Files    | Rules                                                                                                                                                                   |
|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `.css`   | [`stylelint-config-standard-scss`](https://www.npmjs.com/package/stylelint-config-standard-scss), best practices, code style                                              |
| `.scss`  | Same, with the Sass rules of [`stylelint-scss`](https://www.npmjs.com/package/stylelint-scss)                                                                            |
| `.vue`   | Same, in `<style>` and `<style lang="scss">` blocks, with [`stylelint-config-recommended-vue`](https://www.npmjs.com/package/stylelint-config-recommended-vue)            |

## Recipes

### Override Rules

Rules in your config override the shared config:

```js
export default {
    extends: [
        '@front-factory/stylelint-config'
    ],
    rules: {
        '@stylistic/scss/indentation': 2
    }
};
```

> [!NOTE]
> Every stylesheet is parsed as SCSS, so the code style rules use the `@stylistic/scss/` prefix, even in `.css` files.

### Ignore Files

Stylelint skips `node_modules`. Ignore build folders in your config:

```js
export default {
    extends: [
        '@front-factory/stylelint-config'
    ],
    ignoreFiles: [
        'dist/**',
        'coverage/**'
    ]
};
```

## Code Style

Every style rule is auto-fixable with `stylelint --fix`:

```scss
// Before
$gap:8px;
$sizes:(small:4px,large:16px);
.card{display:flex;margin:0px 0px;color:#FFFFFF;
&:hover{opacity:.8}
.title{font-family:'Inter',sans-serif}}
```

```scss
// After
$gap: 8px;

$sizes: (
    small: 4px,
    large: 16px
);

.card {
    display: flex;
    margin: 0;
    color: #fff;

    &:hover {
        opacity: 0.8;
    }

    .title {
        font-family: Inter, sans-serif;
    }
}
```

- 4 spaces, double quotes, semicolons.
- Every block on multiple lines, a blank line between rules.
- One entry per line in Sass maps and a blank line around them, a space after the commas of `@each` and the colons of maps and named arguments.
- Short, lowercase colors, numbers with a leading zero and no useless units or repeated values.
- Modern notations: `rgb(0 0 0 / 0.5)`, `@media (width >= 768px)`.

See [`test/fixtures`](test/fixtures) for complete CSS, SCSS and Vue examples: each `input` file and its `output` after `stylelint --fix`.

## Editor

With the [Stylelint extension for VS Code](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint), lint SCSS and Vue and fix on save in `.vscode/settings.json`:

```json
{
    "stylelint.validate": [
        "css",
        "scss",
        "vue"
    ],
    "editor.codeActionsOnSave": {
        "source.fixAll.stylelint": "explicit"
    }
}
```

## Migrating From v2

- The code style is now complete: run `stylelint --fix` once.
- Overrides of `@stylistic/` rules use the `@stylistic/scss/` prefix.
- Vue files are linted: add `vue` to the files given to Stylelint.

## Requirements

- Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`
- Stylelint `^18.1.0`

## Contributing

```sh
npm install
npm run lint:check
npm test
```

To change the code style, edit the rules in [`index.js`](index.js) and [`src/rules`](src/rules), then run `npm run test:update` and review the changes to the `output` files in [`test/fixtures`](test/fixtures).

Commits follow [Conventional Commits](https://www.conventionalcommits.org): releases and the [changelog](CHANGELOG.md) are generated by semantic-release.

## License

[MIT](LICENSE.md)

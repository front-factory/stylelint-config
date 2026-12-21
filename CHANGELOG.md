# Changelog

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.1.0](https://github.com/front-factory/stylelint-config/compare/v3.0.0...v3.1.0) (2026-12-21)

### Features

* enforce empty lines around Sass maps and a space after their colons ([1c1bd15](https://github.com/front-factory/stylelint-config/commit/1c1bd158726a01bcbe273e07719b2128831126c9))

## [3.0.0](https://github.com/front-factory/stylelint-config/compare/v2.0.0...v3.0.0) (2026-12-20)

### ⚠ BREAKING CHANGES

* **deps:** requires stylelint ^18.1.0 as a peer dependency
  (previously ^17.15.0). Overrides of @stylistic/ rules must use the
  @stylistic/scss/ prefix.
* the complete code style reports errors on stylesheets
  that passed before: run `stylelint --fix` once. Vue files are linted.

### Features

* complete the code style with the official configs and lint Vue ([a1071bf](https://github.com/front-factory/stylelint-config/commit/a1071bfb0ac9a0df92d23cccf2e9269119a405d0))
* **deps:** upgrade to stylelint 18 and align config packages ([b6f82ce](https://github.com/front-factory/stylelint-config/commit/b6f82ce125f63ad6a02576d7fe1e895976402b85))

## [2.0.0](https://github.com/front-factory/stylelint-config/compare/v1.12.1...v2.0.0) (2026-09-16)

### ⚠ BREAKING CHANGES

* **deps:** requires stylelint ^17.15.0 as a peer dependency (previously ^16.26.1).

### Features

* **deps:** upgrade to stylelint 17 and align config packages ([88261ec](https://github.com/front-factory/stylelint-config/commit/88261ecda876736ce102e9fcf10c3bbf821e6252))

### Bug Fixes

* **deps:** move stylelint to peerDependencies ([fce9b1f](https://github.com/front-factory/stylelint-config/commit/fce9b1f1d52c8e8fce8d598d1f93d748c727fb73))
* **release:** pin conventional-changelog-writer to v9 ([f7c79a9](https://github.com/front-factory/stylelint-config/commit/f7c79a98d8d46c7ea6152e212dd83dd17e21abe1))

## [1.12.1](https://github.com/front-factory/stylelint-config/compare/v1.12.0...v1.12.1) (2025-12-17)

### Bug Fixes

* **deps:** bump to `stylelint` 16.26.1 ([aa43b61](https://github.com/front-factory/stylelint-config/commit/aa43b6146dff5ad3aa2e93e84ece576adccf5b8d))

## [1.12.0](https://github.com/front-factory/stylelint-config/compare/v1.11.0...v1.12.0) (2025-08-22)

### Features

* **deps:** bump to `stylelint` 16.23.1 ([2852922](https://github.com/front-factory/stylelint-config/commit/285292246afcba4926001376bf328baa2efc2b64))
* **rules:** update `at-rule-empty-line-before` rule ([97dcd1a](https://github.com/front-factory/stylelint-config/commit/97dcd1ad85cc4707badadd71cd96e001ca351918))

## [1.11.0](https://github.com/front-factory/stylelint-config/compare/v1.10.0...v1.11.0) (2025-06-24)

### Features

* **rule:** update `at-rule-empty-line-before` with `at-root` ([2c57729](https://github.com/front-factory/stylelint-config/commit/2c57729eb1ab34dae0d5aac10654758de2e89fb9))

## [1.10.0](https://github.com/front-factory/stylelint-config/compare/v1.9.0...v1.10.0) (2025-06-18)

### Features

* **rule:** update `import-notation` ([10225f8](https://github.com/front-factory/stylelint-config/commit/10225f8661b53c325f191288e5f7b000c521c9ce))

## [1.9.0](https://github.com/front-factory/stylelint-config/compare/v1.8.0...v1.9.0) (2025-06-15)

### Features

* **rule:** update `at-rule-empty-line-before` ([45ac05e](https://github.com/front-factory/stylelint-config/commit/45ac05ee6fd39d7a37dc2b4223570bfe5a3ca9eb))

## [1.8.0](https://github.com/front-factory/stylelint-config/compare/v1.7.0...v1.8.0) (2025-06-12)

### Features

* **rules:** add `@stylistic/at-rule-name-space-after` rule ([c49283f](https://github.com/front-factory/stylelint-config/commit/c49283f3458ad14868e3af2b3c78fdf8068468bc))
* **rules:** add `@stylistic/at-rule-semicolon-space-before` rule ([f9f41e9](https://github.com/front-factory/stylelint-config/commit/f9f41e9561b595c9b82eae78ac9f22c6694f8368))
* **rules:** add `@stylistic/max-line-length` rule ([d43d967](https://github.com/front-factory/stylelint-config/commit/d43d9678f2271805f411ee5cc5f62f2688dbf566))
* **rules:** add `color-function-notation` rule ([96fc3c8](https://github.com/front-factory/stylelint-config/commit/96fc3c8bd92907e756edaa8063f6155ef9d6eabe))
* **rules:** add `declaration-no-important` rule ([f4de34e](https://github.com/front-factory/stylelint-config/commit/f4de34ea21848d302f19bd65d5141c14f8eae88e))
* **rules:** add `selector-attribute-quotes` rule ([0839da9](https://github.com/front-factory/stylelint-config/commit/0839da95a6d092246a52ad75d5575329e90671cd))
* **rules:** add `shorthand-property-no-redundant-values` rule ([21e02bc](https://github.com/front-factory/stylelint-config/commit/21e02bc5b0a50e257762ac706a40ba88aca5a965))
* **rules:** add new Scss rules ([2593ad6](https://github.com/front-factory/stylelint-config/commit/2593ad6ecc759eb6671fade6ae238bdb57f9bcce))

## [1.7.0](https://github.com/front-factory/stylelint-config/compare/v1.6.0...v1.7.0) (2025-03-04)

### Features

* **rules:** add `color-hex-length` ([8069735](https://github.com/front-factory/stylelint-config/commit/8069735df13c8104018ec38c2480501562a98b1f))

### Bug Fixes

* **rules:** set `scss/at-mixin-argumentless-call-parentheses` to `never` ([e0d7c24](https://github.com/front-factory/stylelint-config/commit/e0d7c24a2d9f69578e3d0e8a2e35472f378c2286))

### Build System

* **deps:** bump to `stylelint` 16.15.0 ([ba8e32b](https://github.com/front-factory/stylelint-config/commit/ba8e32b16febee3c15fc0e7687d1d3794e44792c))

## [1.6.0](https://github.com/front-factory/stylelint-config/compare/v1.5.0...v1.6.0) (2025-01-08)

### Features

* **rules:** add `scss/no-global-function-names` ([8ae0ca9](https://github.com/front-factory/stylelint-config/commit/8ae0ca98ac160d3cc01f1e9b5b770c50a4173ae8))

## [1.5.0](https://github.com/front-factory/stylelint-config/compare/v1.4.0...v1.5.0) (2025-01-08)

### Features

* **rules:** add `scss/at-function-parentheses-space-before` ([6c20f49](https://github.com/front-factory/stylelint-config/commit/6c20f49ec70c962273bb7a9cde7366cca1f3d089))

## [1.4.0](https://github.com/front-factory/stylelint-config/compare/v1.3.0...v1.4.0) (2024-12-20)

### Features

* **rules:** add Scss rules ([e69b0a2](https://github.com/front-factory/stylelint-config/commit/e69b0a2a364883f79a673423be8d22a31e55c812))

### Build System

* **deps:** bump to `stylelint` 16.12.0 ([8efe85f](https://github.com/front-factory/stylelint-config/commit/8efe85f3556594f60fe173b3cf52ec4650c6baa8))

## [1.3.0](https://github.com/front-factory/stylelint-config/compare/v1.2.0...v1.3.0) (2024-12-04)

### Features

* **rules:** add `custom-property-pattern` ([c43e506](https://github.com/front-factory/stylelint-config/commit/c43e506da78d867f4ca27791f5f08d096fd42b76))
* **rules:** add `selector-class-pattern` ([c675e58](https://github.com/front-factory/stylelint-config/commit/c675e58c4ab463168622fc41bc522ac78ce5dff2))
* **rules:** add `selector-pseudo-class-no-unknown` ([105f2f5](https://github.com/front-factory/stylelint-config/commit/105f2f5c9b051f5e2840c796ebf63eefda071cfb))

## [1.2.0](https://github.com/front-factory/stylelint-config/compare/v1.1.0...v1.2.0) (2024-12-03)

### Features

* **rules:** add `alpha-value-notation` ([0460591](https://github.com/front-factory/stylelint-config/commit/0460591d917aae2be43a97cc56f27f9e6bc653b5))
* **rules:** add `block-no-empty` ([0aaeaf2](https://github.com/front-factory/stylelint-config/commit/0aaeaf2ac36ff70fdf266ee6bcdb8f15c5cf97ab))

## [1.1.0](https://github.com/front-factory/stylelint-config/compare/v1.0.1...v1.1.0) (2024-12-03)

### Features

* **rules:** add `at-rule-empty-line-before` ([5fe9685](https://github.com/front-factory/stylelint-config/commit/5fe9685ceeff31375217aaa5a026317b4d42e6d4))

## [1.0.1](https://github.com/front-factory/stylelint-config/compare/v1.0.0...v1.0.1) (2024-11-29)

### Bug Fixes

* missing `exports` ([1750f74](https://github.com/front-factory/stylelint-config/commit/1750f74594c39ae949420fa80259e1236ac62105))

### Build System

* **deps:** bump to `stylelint` 16.11.0 ([0f8ae6a](https://github.com/front-factory/stylelint-config/commit/0f8ae6a5a161c3b926030d8b34497303d6124f10))

## 1.0.0 (2024-11-29)

### Features

* add rules ([0c10753](https://github.com/front-factory/stylelint-config/commit/0c10753c7fc6e1386b798f8af27b846afaa6023f))

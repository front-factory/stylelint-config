import stylistic from '@stylistic/stylelint-config';
import scssDollarVariableEmptyLineBetween from './src/rules/scss-dollar-variable-empty-line-between.js';
import scssEachCommaSpaceAfter from './src/rules/scss-each-comma-space-after.js';
import scssMapColonSpaceAfter from './src/rules/scss-map-colon-space-after.js';
import scssMapMultiline from './src/rules/scss-map-multiline.js';
import scssNamedArgumentColonSpaceAfter from './src/rules/scss-named-argument-colon-space-after.js';

// stylelint-config-standard-scss parses every stylesheet with postcss-scss, which the plain
// `@stylistic/` rules refuse: the code style uses the `@stylistic/scss/` rules everywhere.
const stylisticScss = stylistic.overrides.find(({ files }) => files === '**/*.scss');

if (!stylisticScss) {
    throw new Error('@front-factory/stylelint-config: the SCSS rules of @stylistic/stylelint-config are missing.');
}

export default {
    extends: [
        'stylelint-config-standard-scss'
    ],
    plugins: [
        '@stylistic/stylelint-plugin',
        scssDollarVariableEmptyLineBetween,
        scssEachCommaSpaceAfter,
        scssMapColonSpaceAfter,
        scssMapMultiline,
        scssNamedArgumentColonSpaceAfter
    ],
    rules: {
        ...stylisticScss.rules,
        'alpha-value-notation': 'number',
        'at-rule-empty-line-before': [
            'always',
            {
                except: [
                    'first-nested'
                ],
                ignore: [
                    'after-comment',
                    'blockless-after-blockless'
                ],
                ignoreAtRules: [
                    'else',
                    'use'
                ]
            }
        ],
        'block-no-empty': null,
        'custom-property-pattern': null,
        'declaration-no-important': true,
        'selector-class-pattern': null,
        'selector-pseudo-class-no-unknown': null,
        '@stylistic/scss/at-rule-name-space-after': 'always',
        '@stylistic/scss/at-rule-semicolon-space-before': 'never',
        '@stylistic/scss/block-closing-brace-newline-before': 'always',
        '@stylistic/scss/block-opening-brace-newline-after': 'always',
        '@stylistic/scss/block-closing-brace-newline-after': [
            'always',
            {
                ignoreAtRules: [
                    'else',
                    'if'
                ]
            }
        ],
        '@stylistic/scss/indentation': 4,
        '@stylistic/scss/max-line-length': null,
        '@stylistic/scss/string-quotes': 'double',
        'scss/comment-no-loud': true,
        'scss/double-slash-comment-empty-line-before': [
            'always',
            {
                ignore: [
                    'between-comments',
                    'stylelint-commands'
                ]
            }
        ],
        'scss/dollar-variable-colon-space-after': 'always',
        'scss/dollar-variable-empty-line-before': [
            'always',
            {
                except: [
                    'first-nested'
                ],
                ignore: [
                    'after-comment',
                    'after-dollar-variable',
                    'inside-single-line-block'
                ]
            }
        ],
        'scss/dollar-variable-pattern': null,
        'scss/selector-no-redundant-nesting-selector': true,
        'front-factory/scss-dollar-variable-empty-line-between': true,
        'front-factory/scss-each-comma-space-after': true,
        'front-factory/scss-map-colon-space-after': true,
        'front-factory/scss-map-multiline': true,
        'front-factory/scss-named-argument-colon-space-after': true
    },
    overrides: [
        {
            files: [
                '**/*.vue'
            ],
            extends: [
                'stylelint-config-recommended-vue/scss'
            ]
        }
    ]
};

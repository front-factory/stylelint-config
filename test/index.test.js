// ============================================================================================= //
//                                            CONFIG                                             //
// ============================================================================================= //

import assert from 'node:assert/strict';
import { test } from 'node:test';
import stylelint from 'stylelint';
import config from '../index.js';

const samples = {
    'a.css': '.a {\n    color: red;\n}\n',
    'a.scss': '$size: 1px;\n\n.a {\n    width: $size;\n}\n',
    'A.vue': '<template>\n    <p>Text</p>\n</template>\n\n<style>\n.a {\n    color: red;\n}\n</style>\n\n<style lang="scss">\n$size: 1px;\n\n.a {\n    width: $size;\n}\n</style>\n'
};

async function lint(code, codeFilename) {
    const { results } = await stylelint.lint({
        code,
        codeFilename,
        config
    });

    return results[0];
}

test('has no deprecated, unknown or misconfigured rules', async () => {
    for (const [
        file,
        code
    ] of Object.entries(samples)) {
        const result = await lint(code, file);

        assert.deepEqual(result.deprecations, [], file);
        assert.deepEqual(result.invalidOptionWarnings, [], file);
        assert.deepEqual(result.parseErrors ?? [], [], file);
    }
});

test('accepts clean CSS, SCSS and Vue code', async () => {
    for (const [
        file,
        code
    ] of Object.entries(samples)) {
        const result = await lint(code, file);

        assert.deepEqual(result.warnings, [], file);
    }
});

test('reports style errors in CSS, SCSS and Vue code', async () => {
    for (const [
        file,
        code
    ] of Object.entries(samples)) {
        const result = await lint(code.replaceAll('    ', '  '), file);

        assert.ok(result.warnings.some(warning => warning.rule === '@stylistic/scss/indentation'), file);
    }
});

test('reports best practices', async () => {
    const result = await lint('.a {\n    color: red !important;\n}\n', 'a.css');

    assert.deepEqual(result.warnings.map(warning => warning.rule), [
        'declaration-no-important'
    ]);
});

test('formats Sass maps, @each variables and named arguments', async () => {
    const cases = {
        '$list: (a, b, c);\n': '$list: (a, b, c);\n',
        '$map: ("a,b": 1, c: 2,);\n': '$map: (\n    "a,b": 1,\n    c: 2,\n);\n',
        '$a: 1;\n\n$b: 2;\n$map: (k: 1);\n': '$a: 1;\n$b: 2;\n\n$map: (\n    k: 1\n);\n',
        '.a {\n    $b: 2;\n    $map: (k: 1);\n}\n': '.a {\n    $b: 2;\n\n    $map: (\n        k: 1\n    );\n}\n',
        '$map: (k: 1);\n$b: 2;\n$c: 3;\n': '$map: (\n    k: 1\n);\n\n$b: 2;\n$c: 3;\n',
        '$map: (k:1, l:(m:2));\n': '$map: (\n    k: 1,\n    l: (m: 2)\n);\n',
        '$b: 2;$map: (k: 1);\n': '$b: 2;\n\n$map: (\n    k: 1\n);\n',
        '.a {\n    $map: (k: 1);\n}\n': '.a {\n    $map: (\n        k: 1\n    );\n}\n',
        '@each $key,$value in $map {\n    .a {\n        width: $value;\n    }\n}\n': '@each $key, $value in $map {\n    .a {\n        width: $value;\n    }\n}\n',
        '.a {\n    color: color.adjust(red, $alpha:-0.1);\n}\n': '.a {\n    color: color.adjust(red, $alpha: -0.1);\n}\n'
    };

    for (const [
        input,
        expected
    ] of Object.entries(cases)) {
        const { code } = await stylelint.lint({
            code: input,
            codeFilename: 'a.scss',
            config,
            fix: true
        });

        assert.equal(code, expected);
        assert.deepEqual((await lint(code, 'a.scss')).warnings, [], code);
    }
});

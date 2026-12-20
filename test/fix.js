// ============================================================================================= //
//                                              FIX                                              //
// ============================================================================================= //

import { readFile } from 'node:fs/promises';
import stylelint from 'stylelint';
import config from '../index.js';

export const extensions = [
    'css',
    'scss',
    'vue'
];

export function fixturePath(name, extension) {
    return new URL(`fixtures/${name}.${extension}`, import.meta.url);
}

export async function fixInput(extension) {
    const code = await readFile(fixturePath('input', extension), 'utf8');

    const { code: output } = await stylelint.lint({
        code,
        codeFilename: `input.${extension}`,
        config,
        fix: true
    });

    const { results } = await stylelint.lint({
        code: output,
        codeFilename: `input.${extension}`,
        config
    });

    return {
        output,
        warnings: results[0].warnings.map(({ rule, text, line }) => `${line}: ${text} (${rule})`)
    };
}

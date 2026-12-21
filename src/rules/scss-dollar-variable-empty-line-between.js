// Between two consecutive Sass variables, requires an empty line before and after a map and
// disallows it between other values. `scss/dollar-variable-empty-line-before` cannot tell maps apart.

import stylelint from 'stylelint';
import parseMap from '../utils/parse-map.js';

const ruleName = 'front-factory/scss-dollar-variable-empty-line-between';

const messages = stylelint.utils.ruleMessages(ruleName, {
    expected: 'Expected empty line before and after a map',
    rejected: 'Unexpected empty line between $-variables'
});

function rule(primary, secondary, { newline }) {
    return (root, result) => {
        if (!stylelint.utils.validateOptions(result, ruleName, {
            actual: primary,
            possible: [
                true
            ]
        })) {
            return;
        }

        root.walkDecls(/^\$/, (decl) => {
            const previous = decl.prev();

            if (!previous?.prop?.startsWith('$')) {
                return;
            }

            const expectsEmptyLine = [
                previous,
                decl
            ].some(({ value }) => parseMap(value) !== null);

            const lines = decl.raws.before.split(/\r?\n/);
            const hasEmptyLine = lines.length > 2;

            if (expectsEmptyLine === hasEmptyLine) {
                return;
            }

            stylelint.utils.report({
                result,
                ruleName,
                message: expectsEmptyLine ? messages.expected : messages.rejected,
                node: decl,
                fix: () => {
                    const indentation = lines.length > 1 ? lines.at(-1) : '';

                    decl.raws.before = newline.repeat(expectsEmptyLine ? 2 : 1) + indentation;
                }
            });
        });
    };
}

rule.ruleName = ruleName;
rule.messages = messages;

rule.meta = {
    fixable: true
};

export default stylelint.createPlugin(ruleName, rule);

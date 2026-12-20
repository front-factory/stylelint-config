// Puts one entry per line in the Sass maps assigned to variables, like `@stylistic/list-style`
// does for objects in the ESLint config. No Stylelint or stylelint-scss rule formats maps.

import valueParser from 'postcss-value-parser';
import stylelint from 'stylelint';

const ruleName = 'front-factory/scss-map-multiline';

const messages = stylelint.utils.ruleMessages(ruleName, {
    expected: 'Expected one entry per line in a map'
});

function format(map, indentation) {
    const entries = [
        []
    ];

    for (const node of map.nodes) {
        if (node.type === 'div' && node.value === ',') {
            entries.push([]);
        } else {
            entries.at(-1).push(node);
        }
    }

    const trailingComma = entries.at(-1).length === 0;

    const lines = entries
        .filter(entry => entry.length > 0)
        .map(entry => `${indentation}    ${valueParser.stringify(entry).trim()}`);

    return `(\n${lines.join(',\n')}${trailingComma ? ',' : ''}\n${indentation})`;
}

function rule(primary) {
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
            const parsed = valueParser(decl.value);

            const [
                map
            ] = parsed.nodes;

            if (parsed.nodes.length !== 1 || map.type !== 'function' || map.value !== '' || !map.nodes.some(node => node.type === 'div' && node.value === ':')) {
                return;
            }

            const indentation = decl.raws.before.split('\n').at(-1);
            const expected = format(map, indentation);

            if (decl.value === expected) {
                return;
            }

            stylelint.utils.report({
                result,
                ruleName,
                message: messages.expected,
                node: decl,
                word: decl.value,
                fix: () => {
                    decl.value = expected;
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

// Requires a space after the colon of named arguments in Sass function calls, such as
// `color.adjust($color, $lightness: -10%)`, which no Stylelint or stylelint-scss rule checks.

import valueParser from 'postcss-value-parser';
import stylelint from 'stylelint';

const ruleName = 'front-factory/scss-named-argument-colon-space-after';

const messages = stylelint.utils.ruleMessages(ruleName, {
    expected: 'Expected single space after ":" of a named argument'
});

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

        root.walkDecls((decl) => {
            const parsed = valueParser(decl.value);

            let invalid = false;

            parsed.walk((node) => {
                if (node.type !== 'function' || node.value === '') {
                    return;
                }

                node.nodes.forEach((child, index) => {
                    const previous = node.nodes[index - 1];

                    if (child.type === 'div' && child.value === ':' && previous?.type === 'word' && previous.value.startsWith('$') && child.after !== ' ') {
                        invalid = true;
                        child.before = '';
                        child.after = ' ';
                    }
                });
            });

            if (!invalid) {
                return;
            }

            stylelint.utils.report({
                result,
                ruleName,
                message: messages.expected,
                node: decl,
                fix: () => {
                    decl.value = parsed.toString();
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

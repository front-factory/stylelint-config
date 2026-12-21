// Requires a space after the colons of Sass maps, nested ones included, which no Stylelint or
// stylelint-scss rule checks.

import valueParser from 'postcss-value-parser';
import stylelint from 'stylelint';

const ruleName = 'front-factory/scss-map-colon-space-after';

const messages = stylelint.utils.ruleMessages(ruleName, {
    expected: 'Expected single space after ":" in a map'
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

        root.walkDecls(/^(?!--)/, (decl) => {
            const parsed = valueParser(decl.value);

            let invalid = false;

            parsed.walk((node) => {
                if (node.type !== 'function' || node.value !== '') {
                    return;
                }

                for (const child of node.nodes) {
                    if (child.type === 'div' && child.value === ':' && child.after !== ' ') {
                        invalid = true;
                        child.before = '';
                        child.after = ' ';
                    }
                }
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

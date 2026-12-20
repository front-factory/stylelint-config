// Requires a space after the commas between the variables of `@each`, which no Stylelint or
// stylelint-scss rule checks.

import stylelint from 'stylelint';

const ruleName = 'front-factory/scss-each-comma-space-after';

const messages = stylelint.utils.ruleMessages(ruleName, {
    expected: 'Expected single space after "," in @each'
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

        root.walkAtRules('each', (atRule) => {
            const match = /^(.*?)(\s+in\s[\s\S]*)$/.exec(atRule.params);

            if (!match) {
                return;
            }

            const variables = match[1].replaceAll(/\s*,\s*/g, ', ');

            if (variables === match[1]) {
                return;
            }

            stylelint.utils.report({
                result,
                ruleName,
                message: messages.expected,
                node: atRule,
                fix: () => {
                    atRule.params = variables + match[2];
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

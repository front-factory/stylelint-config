// Returns the parsed Sass map of a value, or `null` when the value is not a map.

import valueParser from 'postcss-value-parser';

export default function parseMap(value) {
    const { nodes } = valueParser(value);

    const [
        map
    ] = nodes;

    if (nodes.length !== 1 || map.type !== 'function' || map.value !== '' || !map.nodes.some(node => node.type === 'div' && node.value === ':')) {
        return null;
    }

    return map;
}

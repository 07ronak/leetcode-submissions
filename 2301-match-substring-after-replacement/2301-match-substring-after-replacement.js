/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
    const map = new Map();

    for (const [a, b] of mappings) {
        if (!map.has(a)) {
            map.set(a, new Set())
        }
        map.get(a).add(b);
    }

    const n = sub.length;
    const m = s.length;

    for (let i = 0; i < m - n + 1; i++) {
        for (let j = 0; j < n; j++) {
            if (s[i + j] !== sub[j] && !map.get(sub[j])?.has(s[i + j])) {
                break;
            }
            if (j === n - 1) {
                return true
            }
        }
    }

    return false
};
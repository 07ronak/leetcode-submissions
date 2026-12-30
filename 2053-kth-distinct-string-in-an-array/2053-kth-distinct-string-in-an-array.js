/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    const set = new Set();
    const set2 = new Set();

    for (const c of arr) {
        if (!set.has(c)) {
            set2.add(c);
        } else {
            if (set2.has(c)) {
                set2.delete(c);
            }
        }
        set.add(c);
    }

    if (set2.size < k) return ""

    for (const c of arr) {
        if (set2.has(c)) {
            k--
        }
        if(k===0) return c
    }
};
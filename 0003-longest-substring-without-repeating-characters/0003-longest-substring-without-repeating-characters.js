/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
    const n = s.length;
    const set = new Set();
    let ans = 0;
    let left = 0;

    for (let right = 0; right < n; right++) {
        const c = s[right];

        while (set.has(c)) {
            set.delete(s[left++]);
        }

        set.add(c)

        ans = Math.max(ans, right - left + 1);
    }

    return ans;
};
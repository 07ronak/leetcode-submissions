/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    const n = s.length;
    let left = 0;
    let ans = k;
    const freq = new Array(26).fill(0);
    let maxf = 1;

    for (let right = 0; right < n; right++) {
        const char = s[right];
        const idx = char.charCodeAt(0) - 65;
        freq[idx]++

        maxf = Math.max(maxf, freq[idx]);

        if (right - left + 1 - maxf > k) {
            freq[s[left].charCodeAt(0) - 65]--;
            left++;
        }

        ans = Math.max(ans,right-left+1)
    }

    return ans;
};
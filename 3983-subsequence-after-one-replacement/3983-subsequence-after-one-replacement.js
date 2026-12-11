var canMakeSubsequence = function (s, t) {
    const n = s.length;
    const m = t.length;

    if (n > m) return false;

    const suffix = new Int32Array(m + 1);

    let k = n - 1;
    suffix[m] = n;

    for (let j = m - 1; j >= 0; j--) {
        if (k >= 0 && s[k] === t[j]) k--;

        suffix[j] = k + 1;
    }

    let i = 0;

    for (let j = 0; j < m && i < n; j++) {
        if (n - i > m - j) return false;

        if (s[i] === t[j]) {
            i++;
        } else if (i + 1 >= suffix[j + 1]) {
            // Replacement branch succeeds
            return true;
        }
        // Otherwise, explore the skip branch
    }

    return i === n;
};
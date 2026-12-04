var minWindow = function (s, t) {
    const n = s.length;

    if (t.length > n || t.length === 0) return "";

    const tmap = new Map();

    for (const c of t) {
        tmap.set(c, (tmap.get(c) || 0) + 1);
    }

    const req = tmap.size;
    let matched = 0;

    let ans = Infinity;
    let start = 0;
    let left = 0;

    const smap = new Map();

    for (let right = 0; right < n; right++) {
        const c = s[right];

        if (tmap.has(c)) {
            smap.set(c, (smap.get(c) || 0) + 1);

            if (tmap.get(c) === smap.get(c)) {
                matched++;
            }
        }

        while (matched === req) {
            if (right - left + 1 < ans) {
                ans = right - left + 1;
                start = left;
            }

            const char = s[left++];

            if (tmap.has(char)) {
                if (smap.get(char) === tmap.get(char)) {
                    matched--;
                }

                smap.set(char, smap.get(char) - 1);
            }
        }
    }

    return ans === Infinity ? "" : s.substring(start, start + ans);
};
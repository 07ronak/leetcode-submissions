var appealSum = function (s) {
    const last = new Array(26).fill(-1);
    const n = s.length;
    let ans = 0;

    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        ans += (i - last[c]) * (n - i);
        //console.log(ans)
        last[c] = i;
    }

    return ans;
};
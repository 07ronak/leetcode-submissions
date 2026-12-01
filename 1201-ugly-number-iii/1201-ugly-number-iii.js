var nthUglyNumber = function (n, a, b, c) {
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    const count = (num) => {
        return Math.floor(num / a)
            + Math.floor(num / b)
            + Math.floor(num / c)
            - Math.floor(num / ab)
            - Math.floor(num / ac)
            - Math.floor(num / bc)
            + Math.floor(num / abc);
    };

    let min = 1;
    let max = n * Math.min(a, b, c);

    while (min < max) {
        const mid = Math.floor((min + max) / 2);

        if (count(mid) >= n) {
            max = mid;
        } else {
            min = mid + 1;
        }
    }

    return min;

    function gcd(x, y) {
        if (y === 0) return x;
        return gcd(y, x % y);
    };

    function lcm(x, y) {
        return (x * y) / gcd(x, y);
    };
};
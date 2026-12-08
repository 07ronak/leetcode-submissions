/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
    const n = nums.length;
    if (n === 1) return 0;

    const total = nums.reduce((a, b) => a + b, 0);
    let rsum = 0;
    let ans = n;
    let diff = Infinity;

    for (let i = 0; i < n - 1; i++) {
        rsum += nums[i];

        const res = Math.abs(Math.floor(rsum / (i + 1)) - Math.floor((total - rsum) / (n - i - 1)))
        if (res < diff) {
            diff = res
            ans = i;
        }
    }

    const res = Math.floor(total / n);
    
    if (res < diff) {
        return n - 1;
    }

    return ans;
};
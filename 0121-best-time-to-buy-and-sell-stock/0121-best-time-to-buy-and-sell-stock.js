/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let min = prices[0];
    let ans = 0;

    for (const p of prices) {
        min = Math.min(min, p)
        ans = Math.max(ans, p - min)
    }

    return ans;
};
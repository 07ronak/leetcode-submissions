/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
    let max1 = -Infinity;
    let max2 = -Infinity;

    for (const n of nums) {
        const num = Math.abs(n);

        if (num > max1) {
            max2 = max1;
            max1 = num;
        } else if (num > max2) {
            max2 = num;
        }
    }
    
    return (max1 * max2 * (10 ** 5));
};
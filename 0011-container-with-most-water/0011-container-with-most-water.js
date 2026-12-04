/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
    const n = height.length;

    let left = 0;
    let right = n - 1;

    let ans = 0;

    while (right > left) {
        const h = Math.min(height[left], height[right]);
        ans = Math.max(ans, h * (right - left));

        if (height[left] > h) {
            right--
        } else {
            left++
        }
    }

    return ans;
};
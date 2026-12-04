/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
    const n = nums.length;

    let left = 0
    let right = n - 1;

    while (right > left) {
        const mid = Math.floor((left + right) / 2)

        if (nums[right] < nums[mid]) {
            left = mid + 1
        } else {
            right = mid
        }
    }

    return nums[left]
};
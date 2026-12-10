/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
    const map = new Map();
    const n = nums.length;

    for (let i = 0; i < n; i++) {
        map.set(nums[i], i)
    }

    for (const [a, b] of operations) {
        if (map.has(a)) {
            const idx = map.get(a);
            map.delete(a);
            map.set(b, idx)
        }
    }

    for (const [a, b] of map) {
        nums[b] = a
    }

    return nums
};
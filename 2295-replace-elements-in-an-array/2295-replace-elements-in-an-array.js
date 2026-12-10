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
    const arr = Array.from(map.entries())
    arr.sort((a, b) => a[1] - b[1]);

    return Array.from(arr.map((a) => a[0]));
};
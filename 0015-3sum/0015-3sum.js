/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    const n = nums.length;
    nums.sort((a, b) => a - b);
    const ans = [];

    for (let i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i - 1] === nums[i]) continue;

        if ((nums[i] + nums[i + 1] + nums[i + 2]) > 0) break;

        if ((nums[i] + nums[n - 1] + nums[n - 2]) < 0) continue;

        let j = i + 1;
        let k = n - 1;

        while (k > j) {
            const sum = nums[i] + nums[j] + nums[k];

            if (sum > 0) {
                k--;
            } else if (sum < 0) {
                j++;
            } else {
                ans.push([nums[i], nums[j], nums[k]]);
                j++;
                k--;

                while (nums[j] === nums[j - 1]) j++;
                while (nums[k] === nums[k + 1]) k--;
            }
        }
    }

    return ans
};
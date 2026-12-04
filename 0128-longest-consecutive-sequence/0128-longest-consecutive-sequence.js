/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
    const set = new Set(nums);
    let ans = 0;

    for (const num of set) {
        if (set.has(num - 1)) {
            continue;
        }
        let streak = 1;
        let curr = num;

        while (set.has(curr + 1)) {
            curr++
            streak++
        }

        ans = Math.max(ans,streak);
    }

    return ans;
};
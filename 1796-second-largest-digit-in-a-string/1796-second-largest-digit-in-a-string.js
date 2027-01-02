/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function (s) {
    const exist = new Array(10).fill(false);

    for (const c of s) {
        if (!isNaN(c)) {
            const num = Number(c);
            exist[num] = true;
        }
    }

    let largest = false;

    for (let i = 9; i >= 0; i--) {
        if (exist[i] === true) {
            if (!largest) {
                largest = true
            } else {
                return i
            }
        }
    }

    return -1
};
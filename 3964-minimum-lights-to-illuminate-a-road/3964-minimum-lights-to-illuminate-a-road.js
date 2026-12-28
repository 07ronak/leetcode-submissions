/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
    const n = lights.length
    //store the index to know the pos of min ans max
    const pre = new Array(n + 1).fill(0)

    for (let i = 0; i < n; i++) {
        const v = lights[i]
        if (v > 0) {
            let min = Math.max(0, i - v)
            let max = Math.min(n - 1, i + v)
            pre[min] += 1
            pre[max + 1] -= 1
        }
    }

    let sum = 0
    let set = new Set()
    let count = 0

    for (let i = 0; i < n; i++) {
        sum += pre[i]

        if (set.has(i)) continue

        if (sum === 0) {
            count++
            //set.add(i)
            set.add(i + 1)
            set.add(i + 2)
        }
    }

    return count
};
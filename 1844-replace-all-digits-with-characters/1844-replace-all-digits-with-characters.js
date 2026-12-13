var replaceDigits = function (s) {
    const arr = s.split("");
    const n = arr.length;

    for (let i = 0; i < n; i++) {
        if (i & 1) {
            let char = String.fromCharCode(
                arr[i - 1].charCodeAt(0) + Number(arr[i])
            );

            arr[i] = char;
        }
    }

    return arr.join("");
};
var findFarmland = function (land) {
    const ans = [];
    const rows = land.length;
    const cols = land[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (land[r][c] === 1) {
                const res = [r, c];
                let i = r;
                let j = c;

                while (i < rows && land[i][c]) {
                    //from the top-row, keep moving down till we find valid farmlands;
                    for (j = c; j < cols && land[i][j]; j++) {
                        //starting from the leftmost column for each row;
                        land[i][j] = 0;
                    }
                    i++
                }
                //now, `i` and `j` both point at the bottom right corner;
                //and all the cells inside it are marked to 0;  

                res.push(i - 1, j - 1);
                ans.push(res);
            }
        }
    }

    return ans
};
/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
    const rows = board.length
    const cols = board[0].length
    const n = word.length

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === word[0]) {
                if (bt(r, c, 0) === true) {
                    return true
                }
            }
        }
    }

    return false

    function bt(r, c, idx) {
        if (idx === n) {
            return true
        }

        if (r < 0 || r >= rows) return false
        if (c < 0 || c >= cols) return false
        if (board[r][c] !== word[idx]) return false

        const char = board[r][c]
        board[r][c] = "#"

        const val = (
            bt(r - 1, c, idx + 1) ||
            bt(r + 1, c, idx + 1) ||
            bt(r, c - 1, idx + 1) ||
            bt(r, c + 1, idx + 1)
        )

        board[r][c] = char
        return val
    }
};
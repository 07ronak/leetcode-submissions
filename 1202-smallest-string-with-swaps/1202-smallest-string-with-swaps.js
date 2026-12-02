function smallestStringWithSwaps(s, pairs) {
    const n = s.length;
    const graph = Array.from({ length: n }, () => []);

    // Build an undirected graph
    for (const [a, b] of pairs) {
        graph[a].push(b);
        graph[b].push(a);
    }

    const visited = new Array(n).fill(false);
    const result = s.split("");

    // Find connected components using DFS
    for (let i = 0; i < n; i++) {
        if (visited[i]) continue;

        const stack = [i];
        const indices = [];
        const characters = [];

        visited[i] = true;

        while (stack.length > 0) {
            const node = stack.pop();

            indices.push(node);
            characters.push(s[node]);

            for (const neighbor of graph[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    stack.push(neighbor);
                }
            }
        }

        // Sort indices and characters independently
        indices.sort((a, b) => a - b);
        characters.sort();

        // Assign smallest characters to smallest indices
        for (let j = 0; j < indices.length; j++) {
            result[indices[j]] = characters[j];
        }
    }

    return result.join("");
}
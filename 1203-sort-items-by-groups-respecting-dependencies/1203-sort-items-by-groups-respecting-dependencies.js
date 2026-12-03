var sortItems = function(n, m, group, beforeItems) {
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = m++;
    }

    const itemGraph = Array.from({ length: n }, () => []);
    const groupGraph = Array.from({ length: m }, () => []);

    const itemIndegree = Array(n).fill(0);
    const groupIndegree = Array(m).fill(0);

    for (let v = 0; v < n; v++) {
        for (const u of beforeItems[v]) {
            itemGraph[u].push(v);
            itemIndegree[v]++;

            if (group[u] !== group[v]) {
                groupGraph[group[u]].push(group[v]);
                groupIndegree[group[v]]++;
            }
        }
    }

    const topo = (graph, indegree) => {
        const q = [];
        const order = [];

        indegree.forEach((d, i) => {
            if (d === 0) q.push(i);
        });

        let head = 0;

        while (head < q.length) {
            const u = q[head++];
            order.push(u);

            for (const v of graph[u]) {
                if (--indegree[v] === 0) q.push(v);
            }
        }

        return order.length === graph.length ? order : [];
    };

    const itemOrder = topo(itemGraph, [...itemIndegree]);
    const groupOrder = topo(groupGraph, [...groupIndegree]);

    if (!itemOrder.length || !groupOrder.length) return [];

    const groups = new Map();

    for (const item of itemOrder) {
        if (!groups.has(group[item])) groups.set(group[item], []);
        groups.get(group[item]).push(item);
    }

    const ans = [];

    for (const g of groupOrder) {
        if (groups.has(g)) ans.push(...groups.get(g));
    }

    return ans;
};
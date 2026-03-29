"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function dfsPrevia(graph, start) {
    const visited = new Set();
    const fathers = new Map();
    fathers.set(start, null);
    function dfs(node) {
        visited.add(node);
        const neighbors = graph.get(node) || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                fathers.set(neighbor, node);
                dfs(neighbor);
            }
        }
    }
    dfs(start);
    return fathers;
}
const graph = new Map([
    [1, [2, 3]],
    [2, [4, 5]],
    [3, [6]],
    [4, []],
    [5, [6]],
    [6, []],
]);
console.log("Recorrido DFS:", dfsPrevia(graph, 1));
//# sourceMappingURL=A_DFS.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Búsqueda en profundidad (DFS) usando recursión
function dfs(graph, start) {
    const visited = new Set();
    const result = [];
    function explore(node) {
        if (visited.has(node))
            return;
        visited.add(node);
        result.push(node);
        const neighbors = graph.get(node) || [];
        for (const neighbor of neighbors) {
            explore(neighbor);
        }
    }
    explore(start);
    return result;
}
// Ejemplo de uso:
const graph = new Map([
    ["A", ["B", "C"]],
    ["B", ["D", "E"]],
    ["C", ["F"]],
    ["D", []],
    ["E", ["F"]],
    ["F", []],
]);
console.log("Recorrido DFS:", dfs(graph, "A"));
//# sourceMappingURL=A_DFS_R.js.map
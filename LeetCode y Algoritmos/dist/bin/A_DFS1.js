"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Búsqueda en profundidad (DFS) usando recursión
debugger;
function dfs(graph, start) {
    const visited = new Set();
    const path = [];
    const fathers = new Map();
    fathers.set(start, null);
    function explore(node) {
        if (visited.has(node))
            return;
        visited.add(node);
        path.push(node);
        const neighbors = graph.get(node) || [];
        for (const neighbor of neighbors) {
            fathers.set(neighbor, node);
            explore(neighbor);
        }
    }
    explore(start);
    //return path;
    return fathers;
}
debugger;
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
//# sourceMappingURL=A_DFS1.js.map
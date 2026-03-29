"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function dfsDeteccionCiclos(graph, start) {
    const visited = new Set();
    const recursionStack = new Set(); // <--- NUEVO: Rastrea el camino actual
    const fathers = new Map();
    let ciclos = 0;
    fathers.set(start, null);
    function dfs(node) {
        visited.add(node);
        recursionStack.add(node);
        const neighbors = graph.get(node) || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                fathers.set(neighbor, node);
                dfs(neighbor);
            }
            else if (recursionStack.has(neighbor)) {
                console.log(`Ciclo detectado: ${node} -> ${neighbor}`);
                ciclos++;
            }
        }
        recursionStack.delete(node);
    }
    dfs(start);
    console.log("Cantidad de ciclos reales:", ciclos);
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
console.log("Resultado:");
dfsDeteccionCiclos(graph, 1);
//# sourceMappingURL=A_DFS_Ciclo_Simple.js.map
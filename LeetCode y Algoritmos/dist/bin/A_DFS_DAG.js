"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function esDAG(graph) {
    const estado = new Map();
    let hayCiclo = false;
    for (const v of graph.keys())
        estado.set(v, 0);
    function dfs(u) {
        estado.set(u, 1);
        for (const v of graph.get(u) || []) {
            const est = estado.get(v) || 0;
            if (est === 0)
                dfs(v);
            else if (est === 1)
                hayCiclo = true; // back edge → ciclo
        }
        estado.set(u, 2);
    }
    for (const v of graph.keys()) {
        if (estado.get(v) === 0)
            dfs(v);
    }
    return !hayCiclo;
}
// Ejemplo
const grafo = new Map([
    ["A", ["B"]],
    ["B", ["C"]],
    ["C", ["D"]],
    ["D", ["B"]], // <-- back edge, hay ciclo
    ["E", ["F"]],
    ["F", []],
]);
console.log("¿Es DAG?:", esDAG(grafo) ? "Sí" : "No");
//# sourceMappingURL=A_DFS_DAG.js.map
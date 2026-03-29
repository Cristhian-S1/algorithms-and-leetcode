"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function esDAG(graph) {
    const estado = new Map();
    // Inicializar estado en 0 para todos
    for (const v of graph.keys())
        estado.set(v, 0);
    function dfs(u) {
        estado.set(u, 1); // Visitando
        for (const v of graph.get(u) || []) {
            const est = estado.get(v) || 0;
            if (est === 1)
                return true; // ¡Ciclo encontrado! Retornar true inmediatamente
            if (est === 0) {
                if (dfs(v))
                    return true; // Si el hijo encontró un ciclo, propagarlo hacia arriba
            }
        }
        estado.set(u, 2); // Completado
        return false;
    }
    for (const v of graph.keys()) {
        if (estado.get(v) === 0) {
            if (dfs(v))
                return false; // Si dfs retorna true, hay ciclo -> NO es DAG
        }
    }
    return true;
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
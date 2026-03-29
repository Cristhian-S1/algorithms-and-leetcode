"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//0 es tree, 1 es back y 2 es Forward o Cross
function detectarBackEdges(graph) {
    const estado = new Map();
    let hayCiclo = false;
    // Inicialización
    for (const v of graph.keys()) {
        estado.set(v, 0);
    }
    function dfs(u) {
        estado.set(u, 1); // Marcamos como "visitando" (GRIS)
        const vecinos = graph.get(u) || [];
        for (const v of vecinos) {
            const estadoV = estado.get(v) || 0;
            if (estadoV === 0) {
                dfs(v);
            }
            else if (estadoV === 1) {
                console.log(`Back Edge encontrada: ${u} → ${v}`);
                hayCiclo = true;
            }
            // Si estadoV === 2 (Forward o Cross), lo ignoramos silenciosamente.
        }
        estado.set(u, 2); // Marcamos como completado (NEGRO)
    }
    // Iterar sobre todos los nodos para cubrir grafos desconectados
    for (const v of graph.keys()) {
        if (estado.get(v) === 0)
            dfs(v);
    }
    console.log("\n¿Tiene ciclo?:", hayCiclo ? "Sí" : "No");
}
// --- PRUEBA ---
const grafo = new Map([
    ["A", ["B"]],
    ["B", ["C"]],
    ["C", ["D", "A"]], // C->A es Back Edge
    ["D", []],
    ["E", ["F", "C"]],
    ["F", []],
]);
detectarBackEdges(grafo);
//# sourceMappingURL=A_DFS_Ciclo.js.map
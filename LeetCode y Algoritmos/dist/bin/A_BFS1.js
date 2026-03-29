"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
debugger;
function bfs(grafo, inicio) {
    const vistos = new Map();
    const padres = new Map();
    // Inicialización
    vistos.set(inicio, 0);
    padres.set(inicio, null);
    let nivel = 1;
    let frontera = [inicio];
    while (frontera.length > 0) {
        const proximaFrontera = [];
        for (const u of frontera) {
            const vecinos = grafo.get(u) || [];
            for (const v of vecinos) {
                if (!vistos.has(v)) {
                    vistos.set(v, nivel);
                    padres.set(v, u);
                    proximaFrontera.push(v);
                }
            }
        }
        frontera = proximaFrontera;
        nivel++;
    }
    console.log("Vistos:", vistos);
    console.log("Padres:", padres);
}
debugger;
const grafo1 = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "D", "E"]],
    ["C", ["A", "F"]],
    ["D", ["B"]],
    ["E", ["B", "F"]],
    ["F", ["C", "E"]],
]);
bfs(grafo1, "A");
//# sourceMappingURL=A_BFS1.js.map
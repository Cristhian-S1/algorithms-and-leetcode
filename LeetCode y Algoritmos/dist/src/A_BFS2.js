"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
debugger;
function bfs(grafo, inicio) {
    const vistos = new Map();
    const padres = new Map();
    const queue = [inicio];
    let nivel = 1;
    vistos.set(inicio, 0);
    padres.set(inicio, null);
    while (queue.length > 0) {
        const u = queue.shift(); // O(n) si usas array, pero se puede optimizar
        const vecinos = grafo.get(u) || [];
        for (const v of vecinos) {
            if (!vistos.has(v)) {
                vistos.set(v, nivel);
                padres.set(v, u);
                queue.push(v);
            }
        }
        nivel++;
    }
    console.log("Vistos:", Object.fromEntries(vistos));
    console.log("Padres:", Object.fromEntries(padres));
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
//# sourceMappingURL=A_BFS2.js.map
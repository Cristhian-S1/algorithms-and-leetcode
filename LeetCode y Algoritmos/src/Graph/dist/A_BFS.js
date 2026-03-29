"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function bfs(grafo, inicio) {
    const vistos = new Map();
    const padres = new Map();
    const queue = [inicio];
    vistos.set(inicio, 0);
    padres.set(inicio, null);
    while (queue.length > 0) {
        const u = queue.shift();
        const vecinos = grafo.get(u) || [];
        for (const v of vecinos) {
            if (!vistos.has(v)) {
                // CORRECCIÓN: El nivel depende del padre, no del contador del bucle
                vistos.set(v, vistos.get(u) + 1);
                padres.set(v, u);
                queue.push(v);
            }
        }
    }
    console.log("Vistos (Niveles):", Object.fromEntries(vistos));
    console.log("Padres:", Object.fromEntries(padres));
}
const grafo1 = new Map([
    [1, [2, 3]],
    [2, [1, 4, 5]],
    [3, [1, 6]],
    [4, [2]],
    [5, [2, 6]],
    [6, [3, 5]],
]);
bfs(grafo1, 1);
//# sourceMappingURL=A_BFS.js.map
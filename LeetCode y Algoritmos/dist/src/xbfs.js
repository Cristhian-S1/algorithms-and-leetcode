"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function bfs(grafo, inicio) {
    let nivel = 1;
    let vistos = new Map();
    let padres = new Map();
    let verticesCola = [inicio];
    vistos.set(inicio, 0);
    padres.set(inicio, null);
    while (verticesCola.length > 0) {
        let proximaCola = [];
        for (let vertice of verticesCola) {
            const vecinos = grafo.get(vertice) || [];
            for (let vecino of vecinos) {
                if (!vistos.has(vecino)) {
                    vistos.set(vecino, nivel);
                    padres.set(vecino, vertice);
                    proximaCola.push(vecino);
                }
            }
        }
        verticesCola = proximaCola;
        nivel++;
    }
    console.log(vistos);
}
const grafo = new Map();
grafo.set(1, [2, 6]);
grafo.set(2, [1, 3, 4]);
grafo.set(3, [2, 4, 5]);
grafo.set(4, [2, 3, 5]);
grafo.set(5, [3, 4]);
grafo.set(6, [1]);
bfs(grafo, 1);
//# sourceMappingURL=xbfs.js.map
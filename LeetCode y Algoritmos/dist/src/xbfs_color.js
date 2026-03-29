"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function coloreado(grafo, inicio) {
    let colorVertice = new Map();
    let verticesCola = [inicio];
    colorVertice.set(inicio, 1);
    while (verticesCola.length > 0) {
        let proximaCola = [];
        for (let vertice of verticesCola) {
            let vecinos = grafo.get(vertice) || [];
            let coloresVecinos = new Set();
            for (let vecino of vecinos) {
                if (colorVertice.has(vecino)) {
                    coloresVecinos.add(colorVertice.get(vecino));
                }
                else {
                    proximaCola.push(vecino);
                    // else if (!verticesCola.includes(vecino)) { proximaCola.push(vecino);}
                }
            }
            let colorMinimo = 1;
            while (coloresVecinos.has(colorMinimo)) {
                colorMinimo++;
            }
            colorVertice.set(vertice, colorMinimo);
        }
        verticesCola = proximaCola;
    }
    console.log(colorVertice);
}
const grafo = new Map();
grafo.set(1, [2, 6]);
grafo.set(2, [1, 3, 4]);
grafo.set(3, [2, 4, 5]);
grafo.set(4, [2, 3, 5]);
grafo.set(5, [3, 4]);
grafo.set(6, [1]);
const grafo2 = new Map();
grafo2.set(1, [2]);
grafo2.set(2, [3]);
grafo2.set(3, [1]);
coloreado(grafo2, 1);
//# sourceMappingURL=xbfs_color.js.map
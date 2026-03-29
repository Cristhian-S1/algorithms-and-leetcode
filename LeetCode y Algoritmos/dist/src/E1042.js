"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
debugger;
function gardenNoAdj(n, paths) {
    let grafo = new Map();
    for (const [vertice, vecino] of paths) {
        if (!grafo.has(vertice)) {
            grafo.set(vertice, []);
        }
        grafo.get(vertice).push(vecino);
        if (!grafo.has(vecino)) {
            grafo.set(vecino, []);
        }
        grafo.get(vecino).push(vertice);
    }
    let colorVertice = new Map();
    let frontera = [1];
    let respuesta = [];
    let duplicidad = new Set();
    colorVertice.set(1, 1);
    while (frontera.length > 0) {
        let proximaFrontera = [];
        for (let vertice of frontera) {
            let vecinos = grafo.get(vertice) || [];
            let coloresVecinos = new Set();
            for (let vecino of vecinos) {
                if (colorVertice.has(vecino)) {
                    coloresVecinos.add(colorVertice.get(vecino));
                }
                else {
                    proximaFrontera.push(vecino);
                }
            }
            let colorMinimo = 1;
            while (coloresVecinos.has(colorMinimo)) {
                colorMinimo++;
            }
            colorVertice.set(vertice, colorMinimo);
            respuesta.push(colorMinimo);
            duplicidad.add(colorMinimo);
        }
        frontera = proximaFrontera;
    }
    return respuesta;
}
debugger;
const n = 3;
const paths = [
    [1, 2],
    [2, 3],
    [3, 1],
];
const n2 = 4;
const paths2 = [
    [1, 2],
    [3, 4],
];
const n3 = 4;
const paths3 = [
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 1],
    [1, 3],
    [2, 4],
];
console.log(gardenNoAdj(n2, paths2));
//# sourceMappingURL=E1042.js.map
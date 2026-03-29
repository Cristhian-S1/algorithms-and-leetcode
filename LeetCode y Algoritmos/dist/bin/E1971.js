"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validPath(n, edges, source, destination) {
    const grafo = new Map();
    let vistosefi = new Set();
    for (const [u, v] of edges) {
        if (!grafo.has(u)) {
            grafo.set(u, []);
        }
        grafo.get(u).push(v);
        if (!grafo.has(v)) {
            grafo.set(v, []);
        }
        grafo.get(v).push(u);
    }
    vistosefi.add(source);
    let frontera = [source];
    while (frontera.length > 0) {
        const proximaFrontera = [];
        for (const u of frontera) {
            const vecinos = grafo.get(u) || [];
            for (const v of vecinos) {
                if (!vistosefi.has(v)) {
                    vistosefi.add(v);
                    proximaFrontera.push(v);
                }
            }
        }
        frontera.length = 0;
        frontera = proximaFrontera;
    }
    if (vistosefi.has(destination)) {
        return true;
    }
    else {
        return false;
    }
}
const n = 3;
const edges = [
    [0, 1],
    [1, 2],
    [2, 0],
];
const source = 0;
const destination = 2;
console.log(validPath(n, edges, source, destination));
//# sourceMappingURL=E1971.js.map
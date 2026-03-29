"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function colorearGrafoGreedy(grafo, inicio // Asumimos grafo conectado. Si no, iterar sobre keys.
) {
    const color = new Map();
    const visitados = new Set();
    const cola = [inicio];
    visitados.add(inicio);
    while (cola.length > 0) {
        const u = cola.shift();
        const vecinos = grafo.get(u) || [];
        // 1. Recopilar qué colores están usando mis vecinos YA coloreados
        const coloresVecinos = new Set();
        for (const v of vecinos) {
            if (color.has(v)) {
                coloresVecinos.add(color.get(v));
            }
            else if (!visitados.has(v)) {
                visitados.add(v);
                cola.push(v);
            }
        }
        // 2. Buscar el primer color disponible (Greedy: el más bajo posible)
        let colorAsignado = 1;
        while (coloresVecinos.has(colorAsignado)) {
            colorAsignado++;
        }
        // 3. Asignar color
        color.set(u, colorAsignado);
    }
    return color;
}
const grafo = new Map();
grafo.set(1, [2, 6]);
grafo.set(2, [1, 3, 4]);
grafo.set(3, [2, 4, 5]);
grafo.set(4, [2, 3, 5]);
grafo.set(5, [3, 4]);
grafo.set(6, [1]);
const colores = colorearGrafoGreedy(grafo, 1);
console.log(Object.fromEntries(colores));
//# sourceMappingURL=A_BFS_Color.js.map
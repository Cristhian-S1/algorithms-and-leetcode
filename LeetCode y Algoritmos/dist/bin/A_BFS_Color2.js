"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function colorearGrafoBFS(grafo, inicio) {
    const color = new Map();
    const cola = [inicio];
    // Color inicial para el nodo de inicio
    color.set(inicio, 1);
    while (cola.length > 0) {
        const vertice = cola.shift(); // Sacamos el primero
        const vecinos = grafo.get(vertice) || [];
        // Conjunto de colores usados por vecinos ya coloreados
        const coloresUsados = new Set();
        for (const vecino of vecinos) {
            if (color.has(vecino)) {
                coloresUsados.add(color.get(vecino));
            }
            else {
                // Si el vecino no está coloreado, lo agregamos a la cola
                cola.push(vecino);
            }
        }
        // Asignar el menor color disponible
        let colorAsignado = 1;
        while (coloresUsados.has(colorAsignado)) {
            colorAsignado++;
        }
        color.set(vertice, colorAsignado);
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
const colores = colorearGrafoBFS(grafo, 1);
console.log(Object.fromEntries(colores));
//# sourceMappingURL=A_BFS_Color2.js.map
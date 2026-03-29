"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function esBipartito(grafo) {
    const color = new Map();
    // Iteramos sobre TODOS los nodos por si el grafo es desconectado
    for (const nodoInicial of grafo.keys()) {
        if (color.has(nodoInicial))
            continue; // Si ya lo coloreamos, saltar
        const cola = [nodoInicial];
        color.set(nodoInicial, 0);
        while (cola.length > 0) {
            const u = cola.shift();
            const colorActual = color.get(u);
            const vecinos = grafo.get(u) || [];
            for (const v of vecinos) {
                if (!color.has(v)) {
                    // Asignar obligatoriamente el color opuesto (1 - 0 = 1, ó 1 - 1 = 0)
                    color.set(v, 1 - colorActual);
                    cola.push(v);
                }
                else if (color.get(v) === colorActual) {
                    // Si el vecino ya tiene color y es EL MISMO que el actual -> ERROR
                    return false;
                }
            }
        }
    }
    console.log("El grafo es bipartito.");
    return true;
}
// --- TUS GRAFOS DE PRUEBA ---
const grafo1 = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "D"]],
    ["C", ["A", "D"]],
    ["D", ["B", "C"]],
]); // Es un ciclo de 4 (Cuadrado con cruce? No, es un ciclo C4: A-B-D-C-A). Es bipartito.
const grafo2 = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "C"]],
    ["C", ["A", "B"]],
]); // Triángulo. NO es bipartito.
console.log("Grafo 1:", esBipartito(grafo1)); // true
console.log("Grafo 2:", esBipartito(grafo2)); // false
//# sourceMappingURL=A_BFS_GrafoBipartito.js.map
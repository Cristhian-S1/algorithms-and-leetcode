"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function colorarGrafoBFS(grafo, inicio) {
    const color = new Map();
    const cola = [inicio];
    color.set(inicio, 0); // Primer color al vértice inicial
    while (cola.length > 0) {
        const u = cola.shift();
        const vecinos = grafo.get(u) || [];
        for (const v of vecinos) {
            if (!color.has(v)) {
                // Determinar los colores usados por los vecinos de v
                const coloresUsados = new Set();
                for (const w of grafo.get(v) || []) {
                    if (color.has(w)) {
                        coloresUsados.add(color.get(w));
                    }
                }
                // Asignar el menor color disponible
                let nuevoColor = 0;
                while (coloresUsados.has(nuevoColor))
                    nuevoColor++;
                color.set(v, nuevoColor);
                cola.push(v);
            }
        }
    }
    console.log("Colores asignados:");
    for (const [vertice, c] of color) {
        console.log(` ${vertice}: color ${c}`);
    }
}
const grafo = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "C"]],
    ["C", ["A", "B", "D"]],
    ["D", ["C"]],
]);
colorarGrafoBFS(grafo, "A");
//# sourceMappingURL=A_BFS_Color.js.map
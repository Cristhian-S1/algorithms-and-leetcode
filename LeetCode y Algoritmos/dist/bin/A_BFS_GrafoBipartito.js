"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function colorarYVerificarBipartito(grafo, inicio) {
    const color = new Map();
    const cola = [inicio];
    color.set(inicio, 0); // Asignar el primer color al vértice inicial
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
            else if (color.get(v) === color.get(u)) {
                // Si dos vértices adyacentes comparten color → no bipartito
                console.log(`❌ Conflicto entre ${u} y ${v} (mismo color ${color.get(u)})`);
                console.log("Resultado: El grafo NO es bipartito.\n");
                console.log("Colores asignados:", Object.fromEntries(color));
                return false;
            }
        }
    }
    // Mostrar los colores finales
    console.log("🎨 Colores asignados:");
    for (const [vertice, c] of color) {
        console.log(` ${vertice}: color ${c}`);
    }
    // Verificar si solo se usaron 2 colores
    const totalColores = new Set(color.values()).size;
    const bipartito = totalColores <= 2;
    console.log(bipartito
        ? "\n✅ El grafo es bipartito (solo se usaron 2 colores)."
        : `\nℹ️ El grafo NO es bipartito (se usaron ${totalColores} colores).`);
    return bipartito;
}
const grafo1 = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "D"]],
    ["C", ["A", "D"]],
    ["D", ["B", "C"]],
]);
const grafo2 = new Map([
    ["A", ["B", "C"]],
    ["B", ["A", "C"]],
    ["C", ["A", "B"]],
]);
console.log("Resultado Grafo 1:");
colorarYVerificarBipartito(grafo1, "A");
console.log("\nResultado Grafo 2:");
colorarYVerificarBipartito(grafo2, "A");
//# sourceMappingURL=A_BFS_GrafoBipartito.js.map
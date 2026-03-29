"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Función principal de Dijkstra
 * Retorna: Un objeto con la distancia mínima y el camino recuperado
 */
function encontrarCaminoMinimo(grafo, inicio, fin) {
    // 1. Inicialización (Tabla de distancias y padres)
    const distancias = new Map();
    const padres = new Map();
    const visitados = new Set();
    // Inicializamos todas las distancias como "Infinito" y el inicio en 0
    // (Nota: En TS/JS Infinity es equivalente al INTEGER_MAX_VALUE de tus apuntes)
    for (const nodo of grafo.keys()) {
        distancias.set(nodo, Infinity);
        padres.set(nodo, null);
    }
    distancias.set(inicio, 0);
    // Bucle principal: Mientras queden nodos por visitar
    while (true) {
        // A. SELECCIÓN: Buscar el nodo con la menor distancia que no haya sido visitado
        // (Esto simula la Cola de Prioridad de forma sencilla)
        let nodoActual = null;
        let menorDistancia = Infinity;
        for (const [nodo, dist] of distancias) {
            if (!visitados.has(nodo) && dist < menorDistancia) {
                menorDistancia = dist;
                nodoActual = nodo;
            }
        }
        // Si no encontramos nodo (o la distancia es infinito), terminamos.
        // O si llegamos al destino, podemos parar (optimización).
        if (nodoActual === null || distancias.get(nodoActual) === Infinity)
            break;
        if (nodoActual === fin)
            break;
        // Marcamos como visitado
        visitados.add(nodoActual);
        // B. RELAJACIÓN (Relaxation): La parte clave de tus apuntes
        // Obtenemos los vecinos del nodo actual
        const vecinos = grafo.get(nodoActual);
        if (vecinos) {
            for (const [vecino, pesoArista] of vecinos) {
                if (visitados.has(vecino))
                    continue;
                // La fórmula de relajación: d(v) > d(u) + w(u, v)
                const distanciaActual = distancias.get(vecino) || Infinity;
                const nuevaDistancia = menorDistancia + pesoArista;
                if (nuevaDistancia < distanciaActual) {
                    // Actualizamos la tabla
                    distancias.set(vecino, nuevaDistancia);
                    padres.set(vecino, nodoActual);
                }
            }
        }
    }
    // 3. Reconstrucción del camino (Backtracking desde el fin al inicio)
    const camino = [];
    let paso = fin;
    // Si la distancia es infinita, es que no hay camino
    if (distancias.get(fin) === Infinity) {
        return { distancia: Infinity, camino: [] };
    }
    while (paso !== null) {
        camino.unshift(paso); // Insertamos al principio
        paso = padres.get(paso) || null;
    }
    return {
        distancia: distancias.get(fin),
        camino: camino,
    };
}
// --- EJEMPLO DE USO (Basado en tus apuntes) ---
// Creación del grafo S, A, B, C, D
const miGrafo = new Map();
// Función auxiliar para añadir aristas fácilmente
function agregarArista(origen, destino, peso) {
    if (!miGrafo.has(origen))
        miGrafo.set(origen, new Map());
    if (!miGrafo.has(destino))
        miGrafo.set(destino, new Map()); // Aseguramos que el nodo exista
    miGrafo.get(origen).set(destino, peso);
}
// S -> A (peso 5), S -> B (peso 9) ... etc
agregarArista("S", "A", 5);
agregarArista("S", "B", 9);
agregarArista("A", "B", 2); // A conecta con B
agregarArista("A", "C", 9); // El ejemplo de tu tabla (A->C)
agregarArista("B", "C", 1);
agregarArista("C", "D", 4);
console.log("--- Ejecutando Dijkstra ---");
const resultado = encontrarCaminoMinimo(miGrafo, "S", "C");
console.log(`Distancia mínima S -> C: ${resultado.distancia}`);
console.log(`Camino: ${resultado.camino.join(" -> ")}`);
//# sourceMappingURL=A_Dijkstra.js.map
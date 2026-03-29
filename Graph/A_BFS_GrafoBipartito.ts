function esBipartito(grafo: Map<string, string[]>): boolean {
  const color = new Map<string, number>();

  // Iteramos sobre TODOS los nodos por si el grafo es desconectado
  for (const nodoInicial of grafo.keys()) {
    if (color.has(nodoInicial)) continue; // Si ya lo coloreamos, saltar

    // Iniciamos BFS para este componente
    const cola: string[] = [nodoInicial];
    color.set(nodoInicial, 0); // Color inicial: 0

    while (cola.length > 0) {
      const u = cola.shift()!;
      const colorActual = color.get(u)!;
      const vecinos = grafo.get(u) || [];

      for (const v of vecinos) {
        if (!color.has(v)) {
          // LÓGICA SIMPLIFICADA:
          // Asignar obligatoriamente el color opuesto (1 - 0 = 1, ó 1 - 1 = 0)
          color.set(v, 1 - colorActual);
          cola.push(v);
        } else if (color.get(v) === colorActual) {
          // Si el vecino ya tiene color y es EL MISMO que el actual -> ERROR
          console.log(
            `❌ Conflicto: ${u} y ${v} tienen el mismo color (${colorActual})`
          );
          return false;
        }
      }
    }
  }

  console.log("✅ El grafo es bipartito.");
  // Opcional: imprimir colores
  // console.log(Object.fromEntries(color));
  return true;
}

// --- TUS GRAFOS DE PRUEBA ---

const grafo1 = new Map<string, string[]>([
  ["A", ["B", "C"]],
  ["B", ["A", "D"]],
  ["C", ["A", "D"]],
  ["D", ["B", "C"]],
]); // Es un ciclo de 4 (Cuadrado con cruce? No, es un ciclo C4: A-B-D-C-A). Es bipartito.

const grafo2 = new Map<string, string[]>([
  ["A", ["B", "C"]],
  ["B", ["A", "C"]],
  ["C", ["A", "B"]],
]); // Triángulo. NO es bipartito.

console.log("Grafo 1:", esBipartito(grafo1)); // true
console.log("Grafo 2:", esBipartito(grafo2)); // false

function dfsDeteccionCiclos(
  graph: Map<number, number[]>,
  start: number
): Map<number, number | null> {
  const visited: Set<number> = new Set();
  const recursionStack: Set<number> = new Set(); // <--- NUEVO: Rastrea el camino actual
  const fathers: Map<number, number | null> = new Map();
  let ciclos: number = 0;

  fathers.set(start, null);

  function dfs(node: number) {
    visited.add(node);
    recursionStack.add(node);

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        fathers.set(neighbor, node);
        dfs(neighbor);
      } else if (recursionStack.has(neighbor)) {
        console.log(`Ciclo detectado: ${node} -> ${neighbor}`);
        ciclos++;
      }
    }

    recursionStack.delete(node);
  }

  dfs(start);
  console.log("Cantidad de ciclos reales:", ciclos);
  return fathers;
}
const graph = new Map<number, number[]>([
  [1, [2, 3]],
  [2, [4, 5]],
  [3, [6]],
  [4, []],
  [5, [6]],
  [6, []],
]);

console.log("Resultado:");
dfsDeteccionCiclos(graph, 1);

// Búsqueda en profundidad (DFS) usando recursión
function dfsPrevia(
  graph: Map<number, number[]>,
  start: number
): Map<number, number | null> {
  const visited: Set<number> = new Set();
  // El path no es estrictamente necesario si solo quieres el mapa de padres, pero ayuda a visualizar
  const fathers: Map<number, number | null> = new Map();
  let ciclos: number = 0;

  fathers.set(start, null);

  function dfs(node: number) {
    visited.add(node); // Marcamos como visitado al entrar

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      // CORRECCIÓN: Verificamos ANTES de asignar padre o llamar recursión
      if (!visited.has(neighbor)) {
        fathers.set(neighbor, node);
        dfs(neighbor);
      } else {
        ciclos++;
      }
    }
  }

  dfs(start);
  console.log(ciclos);
  return fathers;
}
// Ejemplo de uso:
const graph = new Map<number, number[]>([
  [1, [2, 3]],
  [2, [4, 5]],
  [3, [6]],
  [4, []],
  [5, [6]],
  [6, []],
]);

console.log("Recorrido DFS:", dfsPrevia(graph, 1));

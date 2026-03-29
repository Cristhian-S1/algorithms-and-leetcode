// Búsqueda en profundidad (DFS) usando recursión
debugger;
function dfs(graph: Map<string, string[]>, start: string): Map<string, string> {
  const visited: Set<string> = new Set();
  const path: string[] = [];
  const fathers: Map<string, string | null> = new Map();

  fathers.set(start, null);
  function explore(node: string) {
    if (visited.has(node)) return;
    visited.add(node);
    path.push(node);

    const neighbors = graph.get(node) || [];
    for (const neighbor of neighbors) {
      fathers.set(neighbor, node);
      explore(neighbor);
    }
  }

  explore(start);
  //return path;
  return fathers;
}
debugger;
// Ejemplo de uso:
const graph = new Map<string, string[]>([
  ["A", ["B", "C"]],
  ["B", ["D", "E"]],
  ["C", ["F"]],
  ["D", []],
  ["E", ["F"]],
  ["F", []],
]);

console.log("Recorrido DFS:", dfs(graph, "A"));

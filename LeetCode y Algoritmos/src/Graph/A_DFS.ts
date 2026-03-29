function dfsPrevia(
  graph: Map<number, number[]>,
  start: number
): Map<number, number | null> {
  const visited: Set<number> = new Set();
  const fathers: Map<number, number | null> = new Map();
  fathers.set(start, null);

  function dfs(u: number) {
    visited.add(u);

    const vecinos = graph.get(u) || [];
    for (const v of vecinos) {
      if (!visited.has(v)) {
        fathers.set(v, u);
        dfs(v);
      }
    }
  }

  dfs(start);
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

const graph2 = new Map<number, number[]>([
  [1, [2, 3]],
  [2, [4]],
  [3, [5]],
  [4, [6]],
  [5, [6]],
  [6, []],
]);

console.log("Recorrido DFS:", dfsPrevia(graph2, 1));

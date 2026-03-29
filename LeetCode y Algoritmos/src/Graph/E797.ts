function dfsPrevia(
  graph: Map<number, number[]>,
  start: number,
  end: number
): number[][] {
  const paths: number[][] = [];
  let path: number[] = [];

  function dfs(u: number) {
    path.push(u);

    if (u === end) {
      paths.push(path.slice());
    } else {
      const neighbors = graph.get(u) || [];
      for (const neighbor of neighbors) {
        dfs(neighbor);
      }
    }
    path.pop();
  }

  dfs(start);
  return paths;
}
const graph = new Map<number, number[]>([
  [1, [2]],
  [3, [1]],
]);

console.log("Recorrido DFS:", dfsPrevia(graph, 1, 3));

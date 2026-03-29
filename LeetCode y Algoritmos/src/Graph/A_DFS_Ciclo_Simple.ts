function dfsDeteccionCiclos(
  graph: Map<number, number[]>,
  start: number
): Map<number, number | null> {
  const visited: Set<number> = new Set();
  const fathers: Map<number, number | null> = new Map();
  fathers.set(start, null);

  const recursionStack: Set<number> = new Set(); // <--- NUEVO: Rastrea el camino actual
  let ciclos: number = 0;

  function dfs(u: number) {
    visited.add(u);
    recursionStack.add(u);

    const vecinos = graph.get(u) || [];
    for (const v of vecinos) {
      if (!visited.has(v)) {
        fathers.set(v, u);
        dfs(v);
      } else if (recursionStack.has(v)) {
        console.log(`Ciclo detectado: ${u} -> ${v}`);
        ciclos++;
      }
    }

    recursionStack.delete(u);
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

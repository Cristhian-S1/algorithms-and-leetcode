type Estado = 0 | 1 | 2; // 0: no visitado, 1: visitando, 2: completado

function esDAG(graph: Map<string, string[]>): boolean {
  const estado = new Map<string, Estado>();
  let hayCiclo = false;

  for (const v of graph.keys()) estado.set(v, 0);

  function dfs(u: string) {
    estado.set(u, 1);
    for (const v of graph.get(u) || []) {
      const est = estado.get(v) || 0;
      if (est === 0) dfs(v);
      else if (est === 1) hayCiclo = true; // back edge → ciclo
    }
    estado.set(u, 2);
  }

  for (const v of graph.keys()) {
    if (estado.get(v) === 0) dfs(v);
  }

  return !hayCiclo;
}

// Ejemplo
const grafo = new Map<string, string[]>([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", ["B"]], // <-- back edge, hay ciclo
  ["E", ["F"]],
  ["F", []],
]);
console.log("¿Es DAG?:", esDAG(grafo) ? "Sí" : "No");

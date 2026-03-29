type Estado = 0 | 1 | 2; // 0: no visitado, 1: visitando, 2: completado

//Asume de que el grafo de DAG ojo a eso
function ordenTopologico(graph: Map<string, string[]>): string[] {
  const visitado = new Set<string>();
  const resultado: string[] = [];

  function dfs(u: string) {
    visitado.add(u);
    for (const v of graph.get(u) || []) {
      if (!visitado.has(v)) dfs(v);
    }
    resultado.push(u); // Se agrega al final al terminar su exploración
  }

  for (const v of graph.keys()) {
    if (!visitado.has(v)) dfs(v);
  }

  return resultado.reverse(); // Se invierte al final
}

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

// Ejemplo DAG
const dag = new Map<string, string[]>([
  ["A", ["C"]],
  ["B", ["C", "D"]],
  ["C", ["E"]],
  ["D", ["F"]],
  ["E", ["H", "F"]],
  ["F", ["G"]],
  ["G", []],
  ["H", []],
]);

if (esDAG(dag)) {
  console.log("Orden topológico:", ordenTopologico(dag));
} else {
  console.log("No se puede ordenar topológicamente: el grafo tiene ciclos");
}

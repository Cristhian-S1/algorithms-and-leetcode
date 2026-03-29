type Estado = 0 | 1 | 2; // 0: no visitado, 1: visitando, 2: completado

//Asume de que el grafo de DAG ojo a eso
function ordenTopologico(graph: Map<number, number[]>): number[] {
  const visitado = new Set<number>();
  const fathers: Map<number, number | null> = new Map();
  const resultado: number[] = [];

  function dfs(u: number) {
    visitado.add(u);

    const vecinos = graph.get(u) || [];
    for (const v of vecinos) {
      if (!visitado.has(v)) {
        fathers.set(v, u);
        dfs(v);
      }
    }
    resultado.push(u); // Se agrega al final al terminar su exploración
  }

  for (const v of graph.keys()) {
    if (!visitado.has(v)) dfs(v);
  }

  return resultado.reverse(); // Se invierte al final
}

function esDAG(graph: Map<number, number[]>): boolean {
  const estado = new Map<number, Estado>();
  let hayCiclo = false;

  for (const v of graph.keys()) estado.set(v, 0);

  function dfs(u: number) {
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

const dag = new Map<number, number[]>([
  [1, [2, 3]],
  [2, [4, 5]],
  [3, [6]],
  [4, []],
  [5, [6]],
  [6, []],
]);

const dag1 = new Map<number, number[]>([
  [1, [2]],
  [2, [3]],
  [3, []],
]);

if (esDAG(dag1)) {
  console.log("Orden topológico:", ordenTopologico(dag1));
} else {
  console.log("No se puede ordenar topológicamente: el grafo tiene ciclos");
}

type Estado = 0 | 1 | 2; // 0: no visitado, 1: visitando, 2: completado

function dfsAnalisis(graph: Map<string, string[]>): void {
  const estado = new Map<string, Estado>();
  const padres = new Map<string, string | null>();
  let hayCiclo = false;

  // Inicializamos todos los vértices
  for (const v of graph.keys()) {
    estado.set(v, 0);
    padres.set(v, null);
  }

  function dfs(u: string) {
    estado.set(u, 1); // visitando

    const vecinos = graph.get(u) || [];
    for (const v of vecinos) {
      const estadoV = estado.get(v) || 0;

      if (estadoV === 0) {
        console.log(`Arista árbol: ${u} → ${v}`);
        padres.set(v, u);
        dfs(v);
      } else if (estadoV === 1) {
        console.log(`Arista hacia atrás (back edge): ${u} → ${v}`);
        hayCiclo = true; // Detectamos ciclo
      } else if (estadoV === 2) {
        // Para distinguir entre forward y cross
        const tiempoU = tiempoFin.get(u)!;
        const tiempoV = tiempoFin.get(v)!;
        if (tiempoU < tiempoV) {
          console.log(`Arista hacia adelante (forward): ${u} → ${v}`);
        } else {
          console.log(`Arista cruzada: ${u} → ${v}`);
        }
      }
    }

    estado.set(u, 2); // completado
    tiempoFin.set(u, ++tiempo);
  }

  // Control de tiempo para detectar forward/cross
  let tiempo = 0;
  const tiempoFin = new Map<string, number>();

  for (const v of graph.keys()) {
    if (estado.get(v) === 0) dfs(v);
  }

  console.log("\n¿Tiene ciclo?:", hayCiclo ? "Sí" : "No");
}

const grafo = new Map<string, string[]>([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D"]],
  ["D", ["B"]], // <-- back edge, hay ciclo
  ["E", ["F"]],
  ["F", []],
]);

dfsAnalisis(grafo);

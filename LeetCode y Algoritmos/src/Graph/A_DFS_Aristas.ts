type Estado = 0 | 1 | 2; // 0: unvisited, 1: visiting, 2: visited

function dfsAnalisis(graph: Map<string, string[]>): void {
  const estado = new Map<string, Estado>();
  const padres = new Map<string, string | null>();
  const tiempoEntrada = new Map<string, number>(); // Necesario para Forward/Cross

  let tiempo = 0;
  let hayCiclo = false;

  // Inicialización
  for (const v of graph.keys()) {
    estado.set(v, 0);
    padres.set(v, null);
  }

  function dfs(u: string) {
    estado.set(u, 1); // Color Gris (Visitando)
    tiempo++;
    tiempoEntrada.set(u, tiempo); // Marcamos cuándo entramos

    const vecinos = graph.get(u) || [];
    for (const v of vecinos) {
      const estadoV = estado.get(v) || 0;

      if (estadoV === 0) {
        // --- TREE EDGE ---
        // El vecino no se ha visto nunca
        // console.log(`🌳 Tree Edge: ${u} → ${v}`);
        padres.set(v, u);
        dfs(v);
      } else if (estadoV === 1) {
        // --- BACK EDGE (CICLO DETECTADO) ---
        // El vecino se está visitando actualmente (es un ancestro en la pila)
        console.log(`🔄 Back Edge (CICLO): ${u} → ${v}`);
        hayCiclo = true;
      } else if (estadoV === 2) {
        // El vecino ya terminó. Puede ser Forward o Cross.
        // Usamos el tiempo de entrada para diferenciar.
        const entradaU = tiempoEntrada.get(u)!;
        const entradaV = tiempoEntrada.get(v)!;

        if (entradaU < entradaV) {
          // --- FORWARD EDGE ---
          // U empezó antes que V, por lo tanto V es descendiente de U
          console.log(`⏩ Forward Edge: ${u} → ${v}`);
        } else {
          // --- CROSS EDGE ---
          // U empezó después que V, por lo tanto son ramas distintas
          console.log(`❌ Cross Edge: ${u} → ${v}`);
        }
      }
    }

    estado.set(u, 2); // Color Negro (Completado)
  }

  // Ejecutar DFS en todos los componentes
  for (const v of graph.keys()) {
    if (estado.get(v) === 0) dfs(v);
  }

  console.log("\n¿Tiene ciclo?:", hayCiclo ? "Sí ⚠️" : "No ✅");
}

// --- PRUEBA CON DIFERENTES TIPOS DE ARISTAS ---
const grafo = new Map<string, string[]>([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["D", "A"]], // C->D (Tree), C->A (Back, ciclo)
  ["D", []],
  ["E", ["F", "C"]], // E->F (Tree), E->C (Cross, porque C ya se terminó antes de empezar E)
  ["F", []],
]);

console.log("Analizando grafo:");
dfsAnalisis(grafo);

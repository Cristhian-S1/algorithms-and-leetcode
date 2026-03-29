debugger;
function bfs(grafo: Map<string, string[]>, inicio: string) {
  const vistos = new Map<string, number>();
  const padres = new Map<string, string | null>();

  // Inicialización
  vistos.set(inicio, 0);
  padres.set(inicio, null);
  let nivel = 1;
  let frontera: string[] = [inicio];

  while (frontera.length > 0) {
    const proximaFrontera: string[] = [];

    for (const u of frontera) {
      const vecinos = grafo.get(u) || [];

      for (const v of vecinos) {
        if (!vistos.has(v)) {
          vistos.set(v, nivel);
          padres.set(v, u);
          proximaFrontera.push(v);
        }
      }
    }

    frontera = proximaFrontera;
    nivel++;
  }

  console.log("Vistos:", vistos);
  console.log("Padres:", padres);
}
debugger;
const grafo1 = new Map<string, string[]>([
  ["A", ["B", "C"]],
  ["B", ["A", "D", "E"]],
  ["C", ["A", "F"]],
  ["D", ["B"]],
  ["E", ["B", "F"]],
  ["F", ["C", "E"]],
]);

bfs(grafo1, "A");

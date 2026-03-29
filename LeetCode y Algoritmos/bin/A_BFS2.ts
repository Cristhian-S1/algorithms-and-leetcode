debugger;
function bfs(grafo: Map<string, string[]>, inicio: string) {
  const vistos = new Map<string, number>();
  const padres = new Map<string, string | null>();
  const queue: string[] = [inicio];
  let nivel = 1;

  vistos.set(inicio, 0);
  padres.set(inicio, null);

  while (queue.length > 0) {
    const u = queue.shift()!; // O(n) si usas array, pero se puede optimizar
    const vecinos = grafo.get(u) || [];

    for (const v of vecinos) {
      if (!vistos.has(v)) {
        vistos.set(v, nivel);
        padres.set(v, u);
        queue.push(v);
      }
    }
    nivel++;
  }

  console.log("Vistos:", Object.fromEntries(vistos));
  console.log("Padres:", Object.fromEntries(padres));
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

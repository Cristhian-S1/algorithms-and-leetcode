"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
function validPath(
  n: number,
  edges: number[][],
  source: number,
  destination: number
): boolean {
  const grafo = new Map<number, number[]>();
  let vistosefi = new Set<number>();

  for (const [u, v] of edges) {
    if (!grafo.has(u)) {
      grafo.set(u, []);
    }
    grafo.get(u)!.push(v);
    if (!grafo.has(v)) {
      grafo.set(v, []);
    }
    grafo.get(v)!.push(u);
  }

  vistosefi.add(source);

  let frontera: number[] = [source];

  while (frontera.length > 0) {
    const proximaFrontera: number[] = [];

    for (const u of frontera) {
      const vecinos = grafo.get(u) || [];

      for (const v of vecinos) {
        if (!vistosefi.has(v)) {
          vistosefi.add(v);
          proximaFrontera.push(v);
        }
      }
    }
    frontera.length = 0;
    frontera = proximaFrontera;
  }

  if (vistosefi.has(destination)) {
    return true;
  } else {
    return false;
  }
}

const n: number = 3;
const edges: number[][] = [
  [0, 1],
  [1, 2],
  [2, 0],
];
const source: number = 0;
const destination: number = 2;

console.log(validPath(n, edges, source, destination));

*/
//# sourceMappingURL=E1971.js.map
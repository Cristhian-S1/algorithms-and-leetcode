debugger;
function gardenNoAdj(n: number, paths: number[][]): number[] {
  let grafo: Map<number, number[]> = new Map();
  for (const [vertice, vecino] of paths) {
    if (!grafo.has(vertice)) {
      grafo.set(vertice, []);
    }
    grafo.get(vertice).push(vecino);
    if (!grafo.has(vecino)) {
      grafo.set(vecino, []);
    }
    grafo.get(vecino).push(vertice);
  }

  let colorVertice: Map<number, number> = new Map();
  let frontera: number[] = [1];
  let respuesta: number[] = [];
  let duplicidad: Set<number> = new Set();

  colorVertice.set(1, 1);

  while (frontera.length > 0) {
    let proximaFrontera: number[] | null = [];
    for (let vertice of frontera) {
      let vecinos: number[] = grafo.get(vertice) || [];
      let coloresVecinos: Set<number> = new Set();

      for (let vecino of vecinos) {
        if (colorVertice.has(vecino)) {
          coloresVecinos.add(colorVertice.get(vecino));
        } else {
          proximaFrontera.push(vecino);
        }
      }

      let colorMinimo: number = 1;
      while (coloresVecinos.has(colorMinimo)) {
        colorMinimo++;
      }
      colorVertice.set(vertice, colorMinimo);

      respuesta.push(colorMinimo);
      duplicidad.add(colorMinimo);
    }
    frontera = proximaFrontera;
  }
  return respuesta;
}
debugger;

const n: number = 3;
const paths: number[][] = [
  [1, 2],
  [2, 3],
  [3, 1],
];

const n2 = 4;
const paths2: number[][] = [
  [1, 2],
  [3, 4],
];

const n3 = 4;
const paths3: number[][] = [
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 1],
  [1, 3],
  [2, 4],
];

console.log(gardenNoAdj(n2, paths2));

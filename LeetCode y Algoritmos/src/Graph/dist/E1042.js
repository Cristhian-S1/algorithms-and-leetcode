"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
function gardenNoAdj(n: number, paths: number[][]): number[] {
  //Construccion del grafo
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

  //Declaraciones
  let colorVertice: Map<number, number> = new Map();

  for (let vertice: number = 1; vertice <= n; vertice++) {
    if (colorVertice.has(vertice)) {
      continue;
    }

    let frontera: number[] = [vertice];

    while (frontera.length > 0) {
      //Recorremos los vertices
      let vertice: number = frontera.shift();

      //Si el vecino del vertice original
      if (colorVertice.has(vertice)) {
        continue;
      }

      let vecinos: number[] = grafo.get(vertice) || [];
      let coloresVecinos: Set<number> = new Set();

      //Recorremos los vecinos de ese vertice
      for (let vecino of vecinos) {
        if (!colorVertice.has(vecino)) {
          // Sino esta coloreado lo agregamos para en otro ciclo ser coloreado
          frontera.push(vecino);
        } else {
          // Agregamos el color del vecino en caso de que este coloreado
          coloresVecinos.add(colorVertice.get(vecino));
        }
      }

      //Coloreamos con el color que se encuentra disponible
      let colorMinimo: number = 1;
      while (coloresVecinos.has(colorMinimo)) {
        colorMinimo++;
      }
      colorVertice.set(vertice, colorMinimo);
    }
  }

  let resultado: number[] = [];
  for (let i: number = 1; i <= n; i++) {
    resultado.push(colorVertice.get(i));
  }
  return resultado;
}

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

const n4 = 5;
const paths4: number[][] = [
  [4, 1],
  [4, 2],
  [4, 3],
  [2, 5],
  [1, 2],
  [1, 5],
];

console.log(gardenNoAdj(n2, paths2));

//Tracking 797, dame todos los caminos

*/
//# sourceMappingURL=E1042.js.map
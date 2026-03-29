// Búsqueda en profundidad (DFS) usando recursión
debugger;
function dfs(graph: Map<number, number[]>, start: number): number[][] {
  const paths: number[][] = [];
  let path: number[] = [];

  function explore(u: number) {
    path.push(u);

    if (u === 3) {
      paths.push(path.slice());
    } else {
      const neighbors = graph.get(u) || [];
      for (const neighbor of neighbors) {
        explore(neighbor);
      }
    }
    path.pop();
  }

  explore(start);
  return paths;
}
debugger;
// Ejemplo de uso:
const graph = new Map<number, number[]>([
  [1, [2]],
  [3, [1]],
]);

console.log("Recorrido DFS:", dfs(graph, 1));

//Dime que

//parar al segundo nivel y entonces puedo hacer un compilado de lo que haya visto en la segunda frontera
//1311 y el segundo nivel ya que son los amigos de mis amigos

const graph1: number[][] = [[1, 2], [3], [3], []];

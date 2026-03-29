"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Búsqueda en profundidad (DFS) usando recursión
debugger;
function dfs(graph, start) {
    const paths = [];
    let path = [];
    function explore(u) {
        path.push(u);
        if (u === 3) {
            paths.push(path.slice());
        }
        else {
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
const graph = new Map([
    [1, [2]],
    [3, [1]],
]);
console.log("Recorrido DFS:", dfs(graph, 1));
//Dime que
//parar al segundo nivel y entonces puedo hacer un compilado de lo que haya visto en la segunda frontera
//1311 y el segundo nivel ya que son los amigos de mis amigos
const graph1 = [[1, 2], [3], [3], []];
//# sourceMappingURL=E797.js.map
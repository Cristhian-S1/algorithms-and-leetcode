"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function bfs(graph, start) {
    const visited = new Set();
    const queue = [];
    const result = [];
    visited.add(start);
    queue.push(start);
    while (queue.length > 0) {
        const node = queue.shift();
        result.push(node);
        const neighbors = graph.get(node) || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
    return result;
}
// Example usage:
const graph = new Map();
graph.set(1, [2, 3]);
graph.set(2, [4]);
graph.set(3, [4, 5]);
graph.set(4, []);
graph.set(5, []);
console.log(bfs(graph, 1)); // Output: [1, 2, 3, 4, 5]
//# sourceMappingURL=A_BFS.js.map
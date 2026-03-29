function dfsIterativo(graph: Map<string, string[]>, start: string): string[] {
  const visited = new Set<string>();
  const result: string[] = [];
  const stack: string[] = [start];

  while (stack.length > 0) {
    const node = stack.pop()!;
    if (!visited.has(node)) {
      visited.add(node);
      result.push(node);
      const neighbors = graph.get(node) || [];
      // Invertimos el orden para que el resultado sea igual al DFS recursivo
      for (let i = neighbors.length - 1; i >= 0; i--) {
        stack.push(neighbors[i]);
      }
    }
  }

  return result;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
debugger;
function quickSort(arr) {
    // Caso base: un arreglo con 0 o 1 elemento ya está ordenado
    if (arr.length <= 1) {
        return arr;
    }
    // Selecciona el pivote. El del medio es una elección común.
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = [];
    const right = [];
    const equal = [];
    // Particiona el arreglo en tres subarreglos
    for (const element of arr) {
        if (element < pivot) {
            left.push(element);
        }
        else if (element > pivot) {
            right.push(element);
        }
        else {
            equal.push(element);
        }
    }
    // Combina recursivamente los subarreglos ordenados
    return [...quickSort(left), ...equal, ...quickSort(right)];
}
// Ejemplo de uso
const unsortedQuick = [5, 1, 4, 2, 7, 3, 6];
const sortedQuick = quickSort(unsortedQuick);
console.log(sortedQuick); // Salida: [1, 2, 3, 4, 5, 6, 7]
debugger;
//# sourceMappingURL=AQuickSort2.js.map
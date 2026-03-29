"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
debugger;
function mergeSort(arr) {
    // Caso base: un arreglo con 0 o 1 elemento ya está ordenado
    if (arr.length <= 1) {
        return arr;
    }
    // Divide el arreglo en dos mitades
    const middle = Math.floor(arr.length / 2);
    const left = arr.slice(0, middle);
    const right = arr.slice(middle);
    // Llama recursivamente a mergeSort y fusiona las mitades
    return merge(mergeSort(left), mergeSort(right));
}
function merge(left, right) {
    const result = [];
    while (left.length && right.length) {
        // 2. Compara el primer elemento de cada uno y añade el menor al resultado.
        //'shift()' extrae y elimina el primer elemento del arreglo.
        result.push(left[0] < right[0] ? left.shift() : right.shift());
    }
    return [...result, ...left, ...right];
}
// Ejemplo de uso
const unsortedMerge = [5, 1, 4, 2, 7, 3, 6];
const sortedMerge = mergeSort(unsortedMerge);
console.log(sortedMerge); // Salida: [3, 9, 10, 27, 38, 43, 82]
debugger;
//# sourceMappingURL=AMergeSort2.js.map
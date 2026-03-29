"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Ordena un arreglo de números utilizando el algoritmo Insertion Sort (Ordenamiento por Inserción).
 * El algoritmo realiza el ordenamiento in situ (modifica el arreglo original).
 * * @param arr El arreglo de números a ordenar.
 * @returns El mismo arreglo, ahora ordenado.
 */
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
    return arr;
}
function insertSorted(sortedArray, newNumber) {
    sortedArray.push(newNumber);
    let last = sortedArray.length - 1; //Ultima posicion
    const key = sortedArray[last]; //Aca se inserto newNumber
    let j = last - 1; //Penultima posicion
    while (j >= 0 && sortedArray[j] > key) {
        sortedArray[j + 1] = sortedArray[j]; //Se van corriendo los elementos para dejar espacio
        j = j - 1;
    }
    sortedArray[j + 1] = key;
    return sortedArray;
}
// --- Ejemplo de Uso ---
const listaDesordenada = [5, 1, 4, 2, 8];
console.log("Arreglo original:", listaDesordenada);
insertionSort(listaDesordenada);
console.log("Arreglo ordenado:", listaDesordenada);
//# sourceMappingURL=AInsertion_Sort.js.map
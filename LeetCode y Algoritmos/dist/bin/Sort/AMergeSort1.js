"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeSort(list) {
    if (list.length <= 1) {
        return list;
    }
    let mid = Math.floor(list.length / 2);
    let izq = list.slice(0, mid);
    let drh = list.slice(mid);
    return merge(mergeSort(izq), mergeSort(drh));
}
function merge(izq, drh) {
    let resultado = [];
    while (izq.length && drh.length) {
        if (izq[0] < drh[0]) {
            resultado.push(izq.shift());
        }
        else {
            resultado.push(drh.shift());
        }
    }
    return [...resultado, ...izq, ...drh];
}
const list = [5, 1, 4, 2, 7, 3, 6];
console.log(mergeSort(list));
//# sourceMappingURL=AMergeSort1.js.map
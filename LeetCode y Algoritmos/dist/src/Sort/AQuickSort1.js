"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function quickSort(list) {
    if (list.length <= 1) {
        return list;
    }
    let pivote = list[Math.floor(list.length / 2)];
    let igual = [];
    let izq = [];
    let drh = [];
    for (let i = 0; i < list.length; i++) {
        if (list[i] < pivote) {
            izq.push(list[i]);
        }
        else if (list[i] > pivote) {
            drh.push(list[i]);
        }
        else {
            igual.push(list[i]);
        }
    }
    return [...quickSort(izq), ...quickSort(igual), ...quickSort(drh)];
}
const list = [5, 1, 4, 2, 7, 3, 6];
console.log(quickSort(list));
//# sourceMappingURL=AQuickSort1.js.map
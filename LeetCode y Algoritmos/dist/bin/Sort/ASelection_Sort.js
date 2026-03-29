"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function selectionSort(list) {
    for (let i = 0; i < list.length - 1; i++) {
        let indexMin = i;
        for (let j = i + 1; j < list.length; j++) {
            if (list[j] < list[indexMin]) {
                indexMin = j;
            }
        }
        const temp = list[i];
        list[i] = list[indexMin];
        list[indexMin] = temp;
    }
    console.log(list);
}
const list = [5, 1, 4, 2, 7, 3, 6];
selectionSort(list);
//# sourceMappingURL=ASelection_Sort.js.map
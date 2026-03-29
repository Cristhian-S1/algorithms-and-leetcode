"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function searchBinary(list, target) {
    let left = 0;
    let right = list.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (list[mid] == target) {
            return mid;
        }
        if (list[mid] > target) {
            right = mid - 1;
        }
        else {
            left = mid + 1;
        }
    }
    return -1;
}
const list = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
const target = 20;
console.log(searchBinary(list, target));
//# sourceMappingURL=ASearchBinary.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function majorityElement(nums) {
    let map = new Map();
    let high = 0;
    let n = nums[0];
    for (let i = 0; i < nums.length; i++) {
        if (!map.has(nums[i])) {
            map.set(nums[i], 0);
        }
        else {
            const value = map.get(nums[i]) + 1;
            if (value > high) {
                high = value;
                n = nums[i];
            }
            map.set(nums[i], value);
        }
    }
    return n;
}
const nums = [2, 2, 1, 1, 1, 2, 2];
console.log(majorityElement(nums));
//# sourceMappingURL=E169.js.map
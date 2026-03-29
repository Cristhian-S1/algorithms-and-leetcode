"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numRescueBoats(people, limit) {
    let cont = 0;
    people.sort();
    for (let i = 0; i < people.length; i++) {
        if (people[i] == limit) {
            cont++;
        }
        let j = i + 1;
        while (j < people.length && people[i] + people[j] < limit) {
            j++;
        }
        console.log(people[i]);
    }
    return 0;
}
/*
Input: people = [3,5,3,4], limit = 5
Output: 4
Explanation: 4 boats (3), (3), (4), (5)
*/
const people = [3, 5, 3, 4];
const limit = 5;
numRescueBoats(people, limit);
//# sourceMappingURL=E881.js.map
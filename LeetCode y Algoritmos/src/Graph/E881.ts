function numRescueBoats(people: number[], limit: number): number {
  let cont: number = 0;
  people.sort();
  for (let i: number = 0; i < people.length; i++) {
    if (people[i] == limit) {
      cont++;
    }
    let j: number = i + 1;
    while (j < people.length && people[i]! + people[j]! < limit) {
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
const people: number[] = [3, 5, 3, 4];
const limit: number = 5;

numRescueBoats(people, limit);

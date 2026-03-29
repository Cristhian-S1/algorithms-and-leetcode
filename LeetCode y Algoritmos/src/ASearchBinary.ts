function searchBinary(list: number[], target: number): number {
  let left: number = 0;
  let right: number = list.length - 1;

  while (left <= right) {
    const mid: number = Math.floor((left + right) / 2);
    if (list[mid] == target) {
      return mid;
    }

    if (list[mid] > target) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return -1;
}

const list: number[] = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
const target: number = 20;

console.log(searchBinary(list, target));

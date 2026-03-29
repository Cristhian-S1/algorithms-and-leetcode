function majorityElement(nums: number[]): number {
  let map: Map<number, number> = new Map();
  let high: number = 0;
  let n: number = nums[0];
  for (let i: number = 0; i < nums.length; i++) {
    if (!map.has(nums[i])) {
      map.set(nums[i], 0);
    } else {
      const value: number = map.get(nums[i]) + 1;
      if (value > high) {
        high = value;
        n = nums[i];
      }
      map.set(nums[i], value);
    }
  }
  return n;
}

const nums: number[] = [2, 2, 1, 1, 1, 2, 2];
console.log(majorityElement(nums));

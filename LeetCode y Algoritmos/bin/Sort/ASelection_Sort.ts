function selectionSort(list: number[]): void {
  for (let i: number = 0; i < list.length - 1; i++) {
    let indexMin: number = i;
    for (let j: number = i + 1; j < list.length; j++) {
      if (list[j] < list[indexMin]) {
        indexMin = j;
      }
    }
    const temp: number = list[i];
    list[i] = list[indexMin];
    list[indexMin] = temp;
  }
  console.log(list);
}
const list: number[] = [5, 1, 4, 2, 7, 3, 6];
selectionSort(list);

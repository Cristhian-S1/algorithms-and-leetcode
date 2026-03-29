function quickSort(list: number[]): number[] {
  if (list.length <= 1) {
    return list;
  }

  let pivote: number = list[Math.floor(list.length / 2)];
  let igual: number[] = [];
  let izq: number[] = [];
  let drh: number[] = [];

  for (let i: number = 0; i < list.length; i++) {
    if (list[i] < pivote) {
      izq.push(list[i]);
    } else if (list[i] > pivote) {
      drh.push(list[i]);
    } else {
      igual.push(list[i]);
    }
  }

  return [...quickSort(izq), ...quickSort(igual), ...quickSort(drh)];
}

const list: number[] = [5, 1, 4, 2, 7, 3, 6];
console.log(quickSort(list));

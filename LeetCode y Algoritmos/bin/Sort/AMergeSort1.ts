function mergeSort(list: number[]): number[] {
  if (list.length <= 1) {
    return list;
  }

  let mid: number = Math.floor(list.length / 2);
  let izq: number[] = list.slice(0, mid);
  let drh: number[] = list.slice(mid);

  return merge(mergeSort(izq), mergeSort(drh));
}
function merge(izq: number[], drh: number[]): number[] {
  let resultado: number[] = [];

  while (izq.length && drh.length) {
    if (izq[0] < drh[0]) {
      resultado.push(izq.shift());
    } else {
      resultado.push(drh.shift());
    }
  }

  return [...resultado, ...izq, ...drh];
}
const list: number[] = [5, 1, 4, 2, 7, 3, 6];
console.log(mergeSort(list));

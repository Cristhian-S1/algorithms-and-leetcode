"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function inserSort(list) {
    for (let i = 1; i < list.length; i++) {
        //j empieza en cero
        let j = i - 1;
        //guardamos el elemento actual
        let value = list[i];
        while (j >= 0 && value < list[j]) {
            //El elemento siguiente (Maximo puede ser i y nunca desborda) es igual a el anterior
            list[j + 1] = list[j];
            j--;
        }
        //+1 porque ya se redujo en uno el j, el j actual es el menor o es -1, asi que corresponde en el siguiente
        list[j + 1] = value;
    }
    console.log(list);
}
const list = [5, 1, 4, 2, 7, 3, 6];
inserSort(list);
//# sourceMappingURL=AInsert_Sort1.js.map
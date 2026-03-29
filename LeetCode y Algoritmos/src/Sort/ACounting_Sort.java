/*
 public class ACounting_Sort {
    public static void countingSort(int[] list){
        int min = Integer.MAX_VALUE;
        int max = Integer.MIN_VALUE;
        for(int i = 0 ; i<list.length ; i++){
            if(list[i] < min){
                min = list[i];
            }
            if(list[i] > max){
                max = list[i];
            }
        }
        int[] counting = new int[max-min+1];

        for(int i = 0 ; i<list.length ; i++){
            System.out.println(list[i]-min);
            counting[(list[i]-min)] += 1;
        }
        System.out.println();
        System.out.println();
        //Reconstruir
        for(int i = 0 ; i<counting.length ; i++){

            if(counting[i] >= 1){
                System.out.println((i+min)+" "+counting[i]);
            }
        }
    }
    public static void main(String[] args) {
        int[] list = {5, 10, 4, 12, 7, 3, 6};
        countingSort(list);
    }
}

 */
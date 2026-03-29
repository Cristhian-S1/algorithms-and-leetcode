public class E1029 {
    public static int twoCitySchedCost(int[][] costs) {
        int total = 0;
        for(int[] list : costs){
            total = total + Math.min(list[0], list[1]);
        }
        return total;
    }
    public static void main(String[] args) {
        int[][] matrix = {{10,20},{30,200},{400,50},{30,20}};

        System.out.println(twoCitySchedCost(matrix));
    }
}


public class E495 {
    public static int findPoisonedDuration(int[] timeSeries, int duration){

        int suma = 0;
        for(int i = 0 ; i<timeSeries.length - 1 ; i++){
            if(timeSeries[i] + (duration -1) >= timeSeries[i+1]){
                suma = suma + timeSeries[i+1] - timeSeries[i];
            } else {
                suma = suma + duration;
            }
        }

        return suma + duration;
    }
    public static void main(String[] args) {

        int[] timeSeries = {1,4};
        int duration = 2;
        
        System.out.println(findPoisonedDuration(timeSeries, duration));
    }    
}

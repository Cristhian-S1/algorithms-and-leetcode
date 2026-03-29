
public class E912 {

    public static int[] sort(int[] nums){
        int min = Integer.MAX_VALUE;
        int max = Integer.MIN_VALUE;
        for(int i = 0 ; i<nums.length ; i++){
            if(nums[i] < min){
                min = nums[i];
            }
            if(nums[i] > max){
                max = nums[i];
            }
        }

        int[] list = new int[max-min+1];
        for(int i = 0 ; i<nums.length ; i++){
            list[nums[i]-min]++;
        }

        int index = 0;
        for(int i = 0 ; i<list.length ; i++){
            for(int j = 0; j<list[i] ; j++){
                nums[index] = i+min;
                index++;
            }
        }
        return nums;
    }

    public static void main(String[] args) {
        System.out.print("hello, this is java");
    }
}

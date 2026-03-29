public class E75{
    public static void sort(int[] nums){
        int[] colors = {0,0,0};

        for(int i = 0 ; i<nums.length ; i++){
            colors[nums[i]]++;
        }
        
        int index = 0;
        for(int i = 0 ; i<colors.length ; i++){
            for(int j = 0 ; j<colors[i] ; j++){
                nums[index] = i;
                index++;
            }
        }
    }
    public static void main(String[] args) {
        int[] nums = {2,0,2,1,1,0};
        sort(nums);

                for(int number:nums){
            System.out.print(number+" ");
        }
    }
}
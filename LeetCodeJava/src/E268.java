public class E268 {

    public static int missingNumber(int[] nums) {
        int acum1 = 0;
        int acum2 = 0;

        for (int i = 0 ; i<nums.length ; i++){
            acum1 += nums[i];
            acum2 += i;
        }
        return acum2 + nums.length - acum1;
    }
    public static void main(String[] args) {
        int[] nums = {9,6,4,2,3,5,7,0,1};
        System.out.println(missingNumber(nums));
    }
}
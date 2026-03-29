import java.util.*;
public class E26 {

    public static int removeDuplicates(int[] nums){
        HashSet<Integer> set = new HashSet<>();
        ArrayList<Integer> expectedNums = new ArrayList<>();
        for(Integer number : nums){
            if(!set.contains(number)){
                expectedNums.add(number);
                set.add(number);
            } else{
                set.add(number);
            }
        }

        int k = expectedNums.size();
        for (int i = k ; i<nums.length ; i++){
            expectedNums.add(0);
        }

        System.out.println(expectedNums);
        return k;
    }
    public static void main(String[] args) {

        int[] nums = {0,0,1,1,1,2,2,3,3,4};
        int k = removeDuplicates(nums);

        System.out.println(k);
        
    }
}

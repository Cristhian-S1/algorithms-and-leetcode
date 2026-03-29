import java.util.*;

public class E219 {

    public static boolean containsNearbyDuplicate(int[] nums, int k){

        HashMap<Integer, Integer> map = new HashMap<>();

        for (Integer i = 0 ; i<nums.length ; i++){
            if(!map.containsKey(nums[i])){
                map.put(nums[i], i);
            } else{
                if(i - map.get(nums[i]) == k) {
                    return true;
                }
                map.put(nums[i], i); //Refresco
            }
        }
        return false;
    
    }

    public static void main(String[] args) {

        //int[] nums1 = {1,2,3,1};
        //int k1 = 3;

        //int[] nums2 = {1,0,1,1};
        //int k2 = 1;
        
        int[] nums3 = {1,2,3,1,2,3};
        int k3 = 2;

        System.out.println(containsNearbyDuplicate(nums3,k3));
    }
}

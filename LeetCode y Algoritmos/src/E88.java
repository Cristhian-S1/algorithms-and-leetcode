public class E88 {
    public static void printList(int[] nums1){
        for(int number : nums1){
            System.out.println(number);
        }
    }

    public static void merge(int[] nums1, int m, int[] nums2, int n) {
        int index1 = 0;
        int index2 = 0;
        int des = m;
        while(index1 < nums1.length && index2 < n){
            System.out.println(nums1[index1]+" "+nums2[index2]);
            System.out.println();
            if(nums1[index1] <= nums2[index2] && ((nums1[index1] == 0 && index1 < des) || nums1[index1] != 0)){
                index1++;
            }
            else{
                for(int i = des ; i>index1 ; i--){
                    nums1[i] = nums1[i-1];
                }
                
                nums1[index1] = nums2[index2];
                des++;
                index2++;
            }
        }
        printList(nums1);
        
    }
    public static void main(String[] args) {
        int[] nums1 = {1,2,3,0,0,0};
        int[] nums2 = {2,5,6};

        merge(nums1, 3, nums2, 3);
    }
}

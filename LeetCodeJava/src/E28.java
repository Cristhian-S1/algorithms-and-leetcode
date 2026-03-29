public class E28 {
    public static int strStr(String haystack, String needle){
        int j = 0;
        int len = needle.length();
        for(int i = 0; i<haystack.length() ; i++){
            if(haystack.charAt(i) == needle.charAt(j)){
                j++;
                if(j == len){
                    return i+1-len;
                }
            } else {
                if(j==1){i--;}
                else{i=i-j;}
                j = 0;
            }
        }
        return -1;
    
    }
    public static void main(String[] args) {
        String haystack = "aabaaabaaac";
        String needle =   "aabaaac";

        //haystack = "mississippi", needle = "pi" 
        //haystack = "mississippi", needle = "issip"
        //haystack = "aabaaabaaac", needle = "aabaaac"

        System.out.println(strStr(haystack,needle));
    }
}

public class E202 {
    public static boolean isHappy(int n) {
        if (n == 1) {
            return true;
        }
        if (n == 4) {
            return false;
        }
        
        int m = 1;
        int acum = 0;
    
        while (n / m != 0) {
            acum = acum + ((n / m) % 10) * ((n / m) % 10);
            m = m * 10;
        }
        
        return isHappy(acum);
    }
    
    public static void main(String[] args) {
        int n = 19;
        System.out.println(isHappy(n)); // true
        
        n = 2;
        System.out.println(isHappy(n)); // false
    }
}

public class E9 {

    public static boolean isPalindrome(int x) {

        StringBuilder sb = new StringBuilder().append(x);
        StringBuilder sbReverse = new StringBuilder().append(sb);

        return sbReverse.toString().equals(sb.reverse().toString());
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome(121));
    }
}

import java.util.*;

public class E20 {

    public static boolean isValid(String s) {
        Stack<Character> pila = new Stack<>();
        Stack<Character> resto = new Stack<>();

        HashMap<Character,Character> map = new HashMap<>();
        map.put('(', ')');
        map.put('[', ']');
        map.put('{', '}');
        
        for (int i = 0 ; i<s.length() ; i++){
            if (map.containsKey(s.charAt(i))){
                pila.push(s.charAt(i));
                resto.push(map.get(s.charAt(i)));
            } else if (s.charAt(i) == ')'){
                if(pila.isEmpty() || ')' != resto.peek()) return false;
                pila.pop();
                resto.pop();
            } else if ( s.charAt(i) == ']'){
                if(pila.isEmpty() || ']' != resto.peek()) return false;
                pila.pop();
                resto.pop();
            } else if ( s.charAt(i) == '}'){
                if(pila.isEmpty() || '}' != resto.peek()) return false;
                pila.pop();
                resto.pop();
            }
        }
        if (pila.isEmpty() && pila.isEmpty() && pila.isEmpty()){
            return true;
        }
        return false;
        
    }
    public static void main(String[] args) {
        String s = "[";
        System.out.println(isValid(s));
    }
}

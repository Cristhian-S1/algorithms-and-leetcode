import java.util.*;
public class E290{
    public static boolean wordPattern(String pattern, String s) {
        String[] words = s.split(" ");
        HashMap<Character,String> map = new HashMap<>();

        if(words.length != pattern.length()){
            return false;
        }

        for(int i = 0 ; i<pattern.length() ; i++){
            if(!map.containsKey(pattern.charAt(i))){
                if(!map.containsValue(words[i])){
                    map.put(pattern.charAt(i), words[i]);
                } else{
                    return false;
                }
                
            }
            else{
                if(!words[i].equals(map.get(pattern.charAt(i)))){
                    return false;
                }
            }
        }
        return true;
    }
    public static void main(String[] args) {
        System.out.println(wordPattern("abba", "dog cat cat dog"));

    }
}
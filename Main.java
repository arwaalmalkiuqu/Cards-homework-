import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Card> flaCards = new ArrayList<>();
        
        
       flaCards.add(new Card(" A", false));
        flaCards.add(new Card("B", true));
        flaCards.add(new Card("C", false));
        flaCards.add(new Card("D", true));
        System.out.println("Before sorting:");
        flaCards.forEach(card -> System.out.println(card));
        CardOrganizer organizer = new RecentMistakesFirstSorter();
        organizer.organize(flaCards);
        System.out.println("\nAfter sorting:");
        flaCards.forEach(card -> System.out.println(card));
    }
}
import java.util.Collections;
import java.util.List;
import java. util.Comparator;

public class RecentMistakesFirstSorter implements CardOrganizer {
    @Override
    public void organize(List<Card> cards) {
        Collections.sort(cards, new Comparator<Card>() {
            @Override
            public int compare(Card c1, Card c2) {

               boolean c1Incorrect = c1.wasIncorrectInLastRound();
                boolean c2Incorrect = c2.wasIncorrectInLastRound();
                if (c1Incorrect && !c2Incorrect) {
                    return 1; 
                } else if (!c1Incorrect && c2Incorrect) {
                    return -1; 
                } else {
                    return 0; 
                }
        }     });
    }
}
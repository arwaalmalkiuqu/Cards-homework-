public class Card {
    private String question;
    private boolean wasIncorrect;

    public Card(String question, boolean wasIncorrect) {
        this.question = question;
        this.wasIncorrect = wasIncorrect;
    }

   
    public boolean wasIncorrectInLastRound() { 
        return wasIncorrect; }
@Override
    public String toString() {
        return (wasIncorrect ? "[CORRECT]" : "[MISTAKE]") + " Question: " + question;
    }
}
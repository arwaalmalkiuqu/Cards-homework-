import {Card} from "./Card.js";
import {CardOrganizer} from "./CardOrganizer.js";

export class NewRecentMistakesFirstSorter implements CardOrganizer {
    public organize(cards: Card[]): void {
        cards.sort((a, b) => {
const aIncorrect = a.wasIncorrectInLastRound() ;
const bIncorrect = b.wasIncorrectInLastRound() ;
if (aIncorrect && !bIncorrect) {
return -1; 
} else if (!aIncorrect && bIncorrect) {
return 1; 
} else {
return 0; 
}
});
    }
}   
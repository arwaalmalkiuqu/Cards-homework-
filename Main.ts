import { Card } from "./Card.js";
import { NewRecentMistakesFirstSorter } from "./NewRecentMistakesFirstSorter.js";
import { CardOrganizer } from "./CardOrganizer.js";
const flaCards: Card[] = [];

flaCards.push(new Card("A", false));
flaCards.push(new Card("B", true));
flaCards.push(new Card("C", false));
flaCards.push(new Card("D", true));

console.log("Before sorting:");
flaCards.forEach(card => console.log(card.toString()));

const organizer: CardOrganizer = new NewRecentMistakesFirstSorter();
organizer.organize(flaCards);

console.log("\nAfter sorting:");
flaCards.forEach(card => console.log(card.toString()));
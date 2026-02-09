import { Card } from "./Card.js";

export interface CardOrganizer {
    organize(cards: Card[]): void;
}
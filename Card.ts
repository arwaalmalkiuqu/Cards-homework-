 export class Card {
    private question: string;
    private  wasIncorrect :boolean;
    
    constructor(question: string, wasIncorrect: boolean) {
        this.question = question;
        this.wasIncorrect = wasIncorrect;
    }

    public wasIncorrectInLastRound(): boolean {
        return this.wasIncorrect;
    }
    public toString(): string {
        return (this.wasIncorrect ? "Incorrect: " : "Correct: ") + this.question;
    }}
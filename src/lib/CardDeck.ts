import Card from './Card.ts';

class CardDeck {
    public cards: Card[];
    constructor() {
        this.cards = [];

        const suits: ('hearts' | 'diams' | 'clubs' | 'spades')[] = ['hearts', 'diams', 'clubs', 'spades'];
        const ranks: ('2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A')[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];


        for (const suit of suits) {
            for (const rank of ranks) {
                this.cards.push(new Card(rank, suit));
            }
        }
    }

    getCard(): Card {
        const randomIndex = Math.floor(Math.random() * this.cards.length);
        const removed = this.cards.splice(randomIndex, 1);
        return removed[0];
    }

    getCards(howMany: number): Card[] {
        const result: Card[] = [];
        for (let i = 0; i < howMany; i++) {
            result.push(this.getCard());
        }
        return result;
    }
}

export default CardDeck;
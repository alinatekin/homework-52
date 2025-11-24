export interface CardProps {
    rank: '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';
    suit: 'diams' | 'hearts' | 'clubs' | 'spades';
}

export class Card {
    public rank: CardProps['rank'];
    public suit: CardProps['suit'];

    constructor(rank: CardProps['rank'], suit: CardProps['suit']) {
        this.rank = rank;
        this.suit = suit;
    }
}

export default Card;

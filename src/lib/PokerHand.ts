import { Card } from './Card';

type HandType =
    | 'Royal Flush'
    | 'Straight Flush'
    | 'Four of a Kind'
    | 'Full House'
    | 'Flush'
    | 'Straight'
    | 'Three of a Kind'
    | 'Two Pairs'
    | 'One Pair'
    | 'High Card';


class PokerHand {
    public cards: Card[];

    constructor(cards: Card[]) {
        this.cards = cards;
    }

    getOutcome(): HandType {
        if (this.isRoyalFlush()) return 'Royal Flush';
        if (this.isStraightFlush()) return 'Straight Flush';
        if (this.isFourOfAKind()) return 'Four of a Kind';
        if (this.isFullHouse()) return 'Full House';
        if (this.isFlush()) return 'Flush';
        if (this.isStraight()) return 'Straight';
        if (this.isThreeOfAKind()) return 'Three of a Kind';
        if (this.isTwoPairs()) return 'Two Pairs';
        if (this.isOnePair()) return 'One Pair';
        return 'High Card';
    }

    public isRoyalFlush(): boolean {
        const sortedCards = this.sortCardsByRank();
        return this.isFlush() && sortedCards[0].rank === '10' &&
            sortedCards[1].rank === 'J' &&
            sortedCards[2].rank === 'Q' &&
            sortedCards[3].rank === 'K' &&
            sortedCards[4].rank === 'A';
    }

    public isStraightFlush(): boolean {
        return this.isFlush() && this.isStraight();
    }

    public isFourOfAKind(): boolean {
        const ranks = this.cards.map(card => card.rank);
        return this.hasNOfAKind(ranks, 4);
    }

    public isFullHouse(): boolean {
        const ranks = this.cards.map(card => card.rank);
        const hasThree = this.hasNOfAKind(ranks, 3);
        const hasTwo = this.hasNOfAKind(ranks, 2);
        return hasThree && hasTwo;
    }

    public isFlush(): boolean {
        const suits = this.cards.map(card => card.suit);
        return new Set(suits).size === 1;
    }

    public isStraight(): boolean {
        const sortedCards = this.sortCardsByRank();
        const uniqueRanks = [...new Set(sortedCards.map(card => card.rank))];
        return uniqueRanks.length === 5 &&
            this.getRankIndex(uniqueRanks[4]) - this.getRankIndex(uniqueRanks[0]) === 4;
    }

    public isThreeOfAKind(): boolean {
        const ranks = this.cards.map(card => card.rank);
        return this.hasNOfAKind(ranks, 3);
    }

    public isTwoPairs(): boolean {
        const ranks = this.cards.map(card => card.rank);
        const uniqueRanks = [...new Set(ranks)];
        return uniqueRanks.length === 3;
    }

    public isOnePair(): boolean {
        const ranks = this.cards.map(card => card.rank);
        return this.hasNOfAKind(ranks, 2);
    }

    public sortCardsByRank(): Card[] {
        return this.cards.sort((a, b) => this.getRankIndex(a.rank) - this.getRankIndex(b.rank));
    }

    public getRankIndex(rank: string): number {
        const rankOrder: Record<string, number> = {
            '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
            '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14
        };
        return rankOrder[rank];
    }

    public hasNOfAKind(ranks: string[], n: number): boolean {
        const rankCounts = ranks.reduce((acc, rank) => {
            acc[rank] = (acc[rank] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.values(rankCounts).includes(n);
    }
}

export default PokerHand;
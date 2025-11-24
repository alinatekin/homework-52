interface CardProps {
    rank: '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';
    suit: 'diams' | 'hearts' | 'clubs' | 'spades';
}

const Card: React.FC<CardProps> = ({ rank, suit }) => {
    const suitSymbols: Record<CardProps['suit'], string> = {
        diams: '♦',
        hearts: '♥',
        clubs: '♣',
        spades: '♠',
    };

    const suitSymbol = suitSymbols[suit];

    return (
        <span className={`card rank-${rank.toLowerCase()} ${suit}`}>
            <span className="rank">{rank}</span>
            <span className="suit">{suitSymbol}</span>
    </span>
    );
};

export default Card;
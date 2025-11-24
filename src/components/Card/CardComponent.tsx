import React from 'react';
import type { CardProps } from '../../lib/Card';

const CardComponent: React.FC<CardProps> = ({ rank, suit }) => {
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

export default CardComponent;

//
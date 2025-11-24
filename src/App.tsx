import { useState } from 'react';
import './App.css';
import CardComponent from './components/Card/CardComponent.tsx';
import type { CardProps } from './lib/Card';
import CardDeck from './lib/CardDeck.ts';



const App = () => {

    const [cards, setCards] = useState<CardProps[]>([]);

    const deck = new CardDeck();

    const dealCards = () => {
        const newCards = deck.getCards(5);
        setCards(newCards);
    };

  return (
    <>
        <div className="playingCards faceImages">
            {cards.length === 0 ? (
                <button onClick={dealCards}>Раздать карты</button>
            ) : (
                <div>
                    {cards.map((card, index) => (
                        <CardComponent key={index} rank={card.rank} suit={card.suit} />
                    ))}
                </div>
            )}
        </div>
    </>
  )
};

export default App

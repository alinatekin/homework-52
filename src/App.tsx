import { useState } from 'react';
import './App.css';
import CardComponent from './components/Card/CardComponent.tsx';
import type { CardProps } from './lib/Card';
import CardDeck from './lib/CardDeck.ts';
import { Card } from './lib/Card';
import PokerHand from './lib/PokerHand.ts';

const App = () => {

    const [cards, setCards] = useState<CardProps[]>([]);
    const [combination, setCombination] = useState<string | null>(null);

    const [deck, setDeck] = useState<Card[]>(new CardDeck().cards);

    const dealCards = () => {
        setDeck(prevDeck => {
            if (prevDeck.length < 5) {
                alert('You need a new deck.');
                return prevDeck;
            }

            const newCards = prevDeck.slice(0, 5);
            setCards(newCards);

        const pokerCards: Card[] = newCards.map(
            (card) => new Card(card.rank, card.suit)
        );

        const pokerHand = new PokerHand(pokerCards);
        const outcome = pokerHand.getOutcome();
        setCombination(outcome);
        console.log(outcome);

            return prevDeck.slice(5);

        });
    };

    const reloadDeck = () => {
        const newDeck = new CardDeck().cards;
        setDeck(newDeck);
        setCards([]);
        setCombination(null);
    };

  return (
      <>
          <div className="playingCards faceImages">
              <p>Cards left in deck: {deck.length}</p>

              {combination && <p>Combination of round: {combination}</p>}

              <div>
                  {cards.map((card, index) => (
                      <CardComponent
                          key={index}
                          rank={card.rank}
                          suit={card.suit}
                      />
                  ))}
              </div>

              <button onClick={dealCards} disabled={deck.length < 5}>
                  Раздать карты
              </button>

              <button onClick={reloadDeck}>
                  Получить новую колоду
              </button>
          </div>
      </>
  )
    };

    export default App

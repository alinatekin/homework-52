import './App.css'
import Card from "./components/Card/Card.tsx";
import CardDeck from "./lib/CardDeck.ts";

const deck = new CardDeck();
console.log('5 random cards:', deck.getCards(5));

const App = () => {

  return (
    <>
      <div className="playingCards faceImages">
          <Card rank="K" suit="diams"/>
      </div>

    </>
  )
};

export default App

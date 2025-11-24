import './App.css'
import Card from "./components/Card/Card.tsx";

const App = () => {

  return (
    <>
      <div className="playingCards faceImages">
        <div className="table">
          <Card rank="K" suit="diams"/>
        </div>
      </div>

    </>
  )
};

export default App

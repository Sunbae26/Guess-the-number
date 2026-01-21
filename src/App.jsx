import { useState } from "react";
import "./App.css";
import Result from "./ResultComponent";

function App() {
  const [term, setTerm] = useState("");
  const [secretNum, setSecretNum] = useState(
    Math.floor(Math.random() * 10) + 1
  );
  const [gameOver, setGameOver] = useState(false);
  const [shake, setShake] = useState(false);

  const handleChange = (e) => {
    setTerm(e.target.value);
  };

  const handleWin = () => {
    setGameOver(true);
  };

  const handleWrong = () => {
    setShake(true);
    setTimeout(() => setShake(false), 300);
  };

  const handlePlayAgain = () => {
    setTerm("");
    setGameOver(false);
    setSecretNum(Math.floor(Math.random() * 10) + 1);
  };

  return (
    <div className="bg">
      <div className="container">
        <div className="head">
          <label htmlFor="term">Guess the number between 1 to 10</label>
        </div>

        <input
          id="term"
          type="text"
          name="term"
          value={term}
          onChange={handleChange}
          disabled={gameOver}
          className={shake ? "shake" : ""}
        />

        <Result
          secretNum={secretNum}
          term={term}
          handleWin={handleWin}
          onWrong={handleWrong}
          gameOver={gameOver}
        />

        {gameOver && (
          <button className="play-again" onClick={handlePlayAgain}>
            🔁 Play Again
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

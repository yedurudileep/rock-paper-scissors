import { useState } from "react";
import "./App.css";

function App() {
  const [win, setWin] = useState(0);
  const [loss, setLoss] = useState(0);
  const [tie, setTie] = useState(0);
  const [result, setResult] = useState("");
  const [choices, setChoices] = useState("");

  const playGame = (userChoice) => {
    const choicesArr = ["rock", "paper", "scissor"];
    const computerChoice =
      choicesArr[Math.floor(Math.random() * choicesArr.length)];

    let gameResult = "";

    if (userChoice === computerChoice) {
      gameResult = "🤝 It's a Tie!";
      setTie((prev) => prev + 1);
    } else if (
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "rock" && computerChoice === "scissor") ||
      (userChoice === "scissor" && computerChoice === "paper")
    ) {
      gameResult = "🎉 You Win!";
      setWin((prev) => prev + 1);
    } else {
      gameResult = "😢 Computer Wins!";
      setLoss((prev) => prev + 1);
    }

    setChoices(
      `You chose ${userChoice.toUpperCase()} | Computer chose ${computerChoice.toUpperCase()}`
    );

    setResult(gameResult);
  };

  const resetGame = () => {
    setWin(0);
    setLoss(0);
    setTie(0);
    setResult("");
    setChoices("");
  };

  return (
    <div className="container">
      <div className="game-card">
        <h1>✊ ✋ ✌️</h1>
        <h2>Rock Paper Scissors</h2>

        <div className="buttons">
          <button onClick={() => playGame("rock")}>✊ Rock</button>

          <button onClick={() => playGame("paper")}>✋ Paper</button>

          <button onClick={() => playGame("scissor")}>✌️ Scissor</button>
        </div>

        <div className="choices">{choices}</div>

        <div className="result">{result}</div>

        <div className="score-board">
          <div className="score win">
            <h3>{win}</h3>
            <p>Wins</p>
          </div>

          <div className="score tie">
            <h3>{tie}</h3>
            <p>Ties</p>
          </div>

          <div className="score loss">
            <h3>{loss}</h3>
            <p>Losses</p>
          </div>
        </div>

        <button className="reset-btn" onClick={resetGame}>
          🔄 Reset Game
        </button>
      </div>
    </div>
  );
}

export default App;
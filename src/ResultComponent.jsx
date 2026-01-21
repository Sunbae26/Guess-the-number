import React from "react";

function Result({ secretNum, term, handleWin, onWrong, gameOver }) {
  let result;
  const guess = Number(term);

  if (term || gameOver) {
    if (!term) {
      result = "";
    } else if (isNaN(guess)) {
      result = "Enter valid input";
    } else if (guess > secretNum) {
      result = "Higher 🔼";
      onWrong();
    } else if (guess < secretNum) {
      result = "Lower 🔽";
      onWrong();
    } else if (guess === secretNum) {
      result = "Legend! Correct 🎉";
      handleWin();
    }
  }

  const getColor = (res) => {
    if (!res) return "white";
    if (res.includes("Correct")) return "lightgreen";
    if (res.includes("Higher")) return "orange";
    if (res.includes("Lower")) return "yellow";
    return "white";
  };

  return (
    <h3
      style={{ color: getColor(result) }}
      className={result && result.includes("Correct") ? "correct" : ""}
    >
      {result && `You guessed: ${result}`}
    </h3>
  );
}

export default Result;

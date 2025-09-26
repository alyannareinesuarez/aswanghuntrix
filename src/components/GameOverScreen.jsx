import React from "react";
import { useGame } from "../context/GameContext";

export default function GameOverScreen() {
  const { restartGame, story } = useGame();

  return (
    <div className="game-over">
      <h2>{story["gameover"].text}</h2>
      <button onClick={restartGame}>Play Again</button>
    </div>
  );
}

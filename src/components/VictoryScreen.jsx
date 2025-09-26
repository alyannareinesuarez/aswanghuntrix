import React from "react";
import { useGame } from "../context/GameContext";

export default function VictoryScreen() {
  const { restartGame, story } = useGame();

  return (
    <div className="victory">
      <h2>{story["victory"].text}</h2>
      <button onClick={restartGame}>Play Again</button>
    </div>
  );
}

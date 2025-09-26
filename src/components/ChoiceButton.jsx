import React from "react";
import { useGame } from "../context/GameContext";

export default function ChoiceButton({ choice }) {
  const { makeChoice } = useGame();

  return (
    <button onClick={() => makeChoice(choice)}>
      {choice.text}
    </button>
  );
}

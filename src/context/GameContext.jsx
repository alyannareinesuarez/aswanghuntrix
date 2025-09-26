import React, { createContext, useContext, useState } from "react";

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [player, setPlayer] = useState({ name: "", hp: 100, inventory: [] });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isVictory, setIsVictory] = useState(false);

  // ✅ Update player name
  const setPlayerName = (name) => {
    setPlayer((prev) => ({ ...prev, name }));
  };

  return (
    <GameContext.Provider
      value={{ player, setPlayerName, isGameOver, setIsGameOver, isVictory, setIsVictory }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);

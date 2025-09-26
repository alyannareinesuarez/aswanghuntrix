import React, { useEffect, useRef, useState } from "react";
import story from "./data/story.json";
import StartScreen from "./components/StartScreen"; // or your Name.jsx component
import GameScreen from "./components/GameScreen";
import GameOverScreen from "./components/GameOverScreen";
import VictoryScreen from "./components/VictoryScreen";

const SAVE_KEY = "aswangSave";

export default function App() {
  const [gameState, setGameState] = useState("start"); // start | playing | gameover | victory
  const [playerName, setPlayerName] = useState("");
  const [currentNode, setCurrentNode] = useState("start");
  const [inventory, setInventory] = useState([]);
  const [hp, setHp] = useState(100);

  const [hasSave, setHasSave] = useState(false);
  const [saveDate, setSaveDate] = useState(null);
  const audioRef = useRef(null);

  // check on mount if there's a save
  useEffect(() => {
    const s = localStorage.getItem(SAVE_KEY);
    if (s) {
      try {
        const parsed = JSON.parse(s);
        if (parsed && parsed.playerName) {
          setHasSave(true);
          setSaveDate(parsed.savedAt || null);
        }
      } catch (e) {
        console.warn("Invalid save data in localStorage:", e);
      }
    }
  }, []);

  // Start music when user starts the game -- audio element is top-level so it won't unmount
  const handleStart = (name) => {
    setPlayerName(name);
    setGameState("playing");

    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current
        .play()
        .then(() => console.log("Music started"))
        .catch((err) => console.warn("Music start blocked:", err));
    }
  };

  const handleGameOver = () => setGameState("gameover");
  const handleVictory = () => setGameState("victory");

  // Save current runtime state into localStorage
  const saveGame = () => {
    try {
      const saveData = {
        playerName,
        currentNode,
        inventory,
        hp,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
      setHasSave(true);
      setSaveDate(saveData.savedAt);
      console.log("Game saved:", saveData);
      alert("Game saved!");
    } catch (err) {
      console.error("Save failed:", err);
      alert("Save failed — see console.");
    }
  };

  // Load save from localStorage (validate shape before applying)
  const loadGame = () => {
    const s = localStorage.getItem(SAVE_KEY);
    if (!s) {
      alert("No save found.");
      return;
    }

    try {
      const data = JSON.parse(s);
      // Basic validation
      if (
        typeof data.playerName !== "string" ||
        typeof data.currentNode !== "string" ||
        !Array.isArray(data.inventory) ||
        typeof data.hp !== "number"
      ) {
        throw new Error("Save file shape invalid");
      }

      setPlayerName(data.playerName);
      setCurrentNode(data.currentNode);
      setInventory(data.inventory);
      setHp(data.hp);
      setGameState("playing");
      if (audioRef.current) {
        audioRef.current.volume = 0.35;
        audioRef.current
          .play()
          .catch((err) => console.warn("Music start blocked on load:", err));
      }
      console.log("Loaded save:", data);
    } catch (err) {
      console.error("Failed to load save:", err);
      alert("Failed to load save (see console). Save slot may be corrupted.");
    }
  };

  const clearSave = () => {
    localStorage.removeItem(SAVE_KEY);
    setHasSave(false);
    setSaveDate(null);
    alert("Save cleared.");
  };

  return (
    <div style={{ padding: 18, fontFamily: "serif" }}>
      {/* Global audio (mounted at top level so it persists across screens) */}
      <audio ref={audioRef} loop>
        <source src="/Horror.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Save controls visible on the start screen */}
      {gameState === "start" && (
        <div style={{ marginBottom: 12 }}>
          <button onClick={loadGame} disabled={!hasSave} style={{ marginRight: 8 }}>
            Load Game
          </button>
          <button onClick={clearSave} disabled={!hasSave}>
            Clear Save
          </button>
          {hasSave && saveDate && (
            <div style={{ marginTop: 6, fontSize: 12, color: "#666" }}>
              Save timestamp: {new Date(saveDate).toLocaleString()}
            </div>
          )}
        </div>
      )}

      {/* Screens */}
      {gameState === "start" && (
        <StartScreen
          onStart={(name) => {
            handleStart(name);
            // ensure new session starts at start node
            setCurrentNode("start");
            setInventory([]);
            setHp(100);
          }}
        />
      )}

      {gameState === "playing" && (
        <>
          <GameScreen
            story={story}
            playerName={playerName}
            currentNode={currentNode}
            setCurrentNode={setCurrentNode}
            inventory={inventory}
            setInventory={setInventory}
            hp={hp}
            setHp={setHp}
            onGameOver={() => {
              handleGameOver();
            }}
            onVictory={() => {
              handleVictory();
            }}
          />
          <div style={{ marginTop: 12 }}>
            <button onClick={saveGame}>💾 Save Game</button>
            <button
              onClick={() => {
                setGameState("start");
              }}
              style={{ marginLeft: 8 }}
            >
              Exit to Title
            </button>
          </div>
        </>
      )}

      {gameState === "gameover" && (
        <GameOverScreen
          onRestart={() => {
            setGameState("start");
            setCurrentNode("start");
            setInventory([]);
            setHp(100);
          }}
        />
      )}

      {gameState === "victory" && (
        <VictoryScreen
          onRestart={() => {
            setGameState("start");
            setCurrentNode("start");
            setInventory([]);
            setHp(100);
          }}
        />
      )}
    </div>
  );
}

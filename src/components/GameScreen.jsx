import { useState } from "react";
import story from "./data/story.json";

export default function GameScreen({ playerName, onQuit }) {
  const [currentNode, setCurrentNode] = useState("start");
  const [inventory, setInventory] = useState([]);
  const [hp, setHp] = useState(100);

  const node = story[currentNode];

  const handleChoice = (choice) => {
    const nextNodeKey = choice.to;
    const nextNode = story[nextNodeKey];

    if (nextNode.onArrive) {
      if (nextNode.onArrive.addItem) {
        setInventory((prev) => [...new Set([...prev, nextNode.onArrive.addItem])]);
      }
      if (nextNode.onArrive.takeDamage) {
        setHp((prev) => prev - nextNode.onArrive.takeDamage);
      }
    }

    if (hp <= 0) {
      setCurrentNode("gameOver_hp");
      return;
    }

    setCurrentNode(nextNodeKey);
  };

  const restart = () => {
    setCurrentNode("start");
    setInventory([]);
    setHp(100);
  };

  // Replace {name} in story text with player’s chosen name
  const displayedText = node.text.replace("{name}", playerName);

  return (
    <div style={{ padding: "20px", fontFamily: "serif" }}>
      <h1>🌙 Aswang Hunters</h1>

      {/* Player Status Bar */}
      <div
        style={{
          border: "2px solid black",
          padding: "10px",
          marginBottom: "20px",
          textAlign: "left",
          maxWidth: "400px",
          marginInline: "auto",
          borderRadius: "8px",
          background: "#f8f8f8"
        }}
      >
        <p><strong>Player:</strong> {playerName}</p>
        <p><strong>HP:</strong> {hp}</p>
        <p><strong>Inventory:</strong> {inventory.join(", ") || "None"}</p>
      </div>

      {/* Story Text */}
      <div style={{ margin: "20px 0" }}>
        <p>{displayedText}</p>
      </div>

      {/* Choices or Endings */}
      {node.isEnding ? (
        <>
          <button onClick={restart} style={{ marginRight: "10px" }}>
            Restart Game
          </button>
          <button onClick={onQuit}>Back to Title</button>
        </>
      ) : (
        <div>
          {node.choices
            .filter((choice) => {
              if (choice.requires && !inventory.includes(choice.requires)) {
                return false;
              }
              if (choice.hideIf && inventory.includes(choice.hideIf)) {
                return false;
              }
              return true;
            })
            .map((choice, idx) => (
              <button
                key={idx}
                onClick={() => handleChoice(choice)}
                style={{ display: "block", margin: "10px auto", padding: "10px 15px" }}
              >
                {choice.text}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

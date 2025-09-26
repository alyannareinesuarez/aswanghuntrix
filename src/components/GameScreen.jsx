import React, { useEffect } from "react";

export default function GameScreen({
  story,
  playerName,
  currentNode,
  setCurrentNode,
  inventory,
  setInventory,
  hp,
  setHp,
  onQuit,
  onSave,
}) {
  const node = story[currentNode] ?? { text: "Unknown node", choices: [] };

  useEffect(() => {
    // If hp falls to 0 or below, jump to gameOver node if exists
    if (hp <= 0 && story["gameOver_hp"]) {
      setCurrentNode("gameOver_hp");
    }
  }, [hp, setCurrentNode, story]);

  const handleChoice = (choice) => {
    const nextKey = choice.to;
    const nextNode = story[nextKey];
    if (!nextNode) return;

    // apply nextNode onArrive effects (your JSON uses onArrive)
    if (nextNode.onArrive) {
      if (nextNode.onArrive.addItem) {
        setInventory((prev) => {
          const s = new Set(prev);
          s.add(nextNode.onArrive.addItem);
          return Array.from(s);
        });
      }
      if (nextNode.onArrive.takeDamage) {
        setHp((prev) => prev - nextNode.onArrive.takeDamage);
      }
    }

    setCurrentNode(nextKey);
  };

  const displayText = (node.text || "").replace("{name}", playerName || "");

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20, color: "#f2cfcf" }}>
      <h1 style={{ textAlign: "center" }}>🌙 Aswang Hunters</h1>

      <div style={{ background: "rgba(0,0,0,0.6)", color: "#fff", border: "2px solid #600", padding: 12, borderRadius: 8, marginBottom: 18 }}>
        <div><strong>Player:</strong> {playerName}</div>
        <div><strong>HP:</strong> {hp}</div>
        <div><strong>Inventory:</strong> {inventory.length ? inventory.join(", ") : "None"}</div>

        {/* Save button calls parent onSave which writes current parent state to localStorage */}
      
      </div>

      <div style={{ marginBottom: 20 }}>{displayText}</div>

      {/* Choices */}
      {node.choices && node.choices.length ? (
        node.choices
          .filter((choice) => {
            if (choice.requires && !inventory.includes(choice.requires)) return false;
            if (choice.hideIf && inventory.includes(choice.hideIf)) return false;
            return true;
          })
          .map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleChoice(choice)}
              style={{
                display: "block",
                width: "100%",
                marginBottom: 12,
                padding: "14px 18px",
                background: "#7b0d0d",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {choice.text}
            </button>
          ))
      ) : (
        <div>No choices.</div>
      )}

      <div style={{ marginTop: 18 }}>
        <button onClick={onQuit} style={{ padding: "10px 14px", borderRadius: 8, background: "#333", color: "#fff", border: "none", cursor: "pointer" }}>
          Exit to Title
        </button>
      </div>
    </div>
  );
}

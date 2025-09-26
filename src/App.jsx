import { useState } from "react";
import story from "./data/story.json";
import Name from "./components/StartScreen.jsx";
import MusicTest from "./musictest.jsx";
function App() {
  const [playerName, setPlayerName] = useState("");
  const [started, setStarted] = useState(false);
  const [currentNode, setCurrentNode] = useState("start");
  const [inventory, setInventory] = useState([]);
  const [hp, setHp] = useState(100);

  if (!started) {
    return (
      <Name
        onStart={() => {
          const input = document.getElementById("playerName");
          setPlayerName(input.value || "Hunter");
          setStarted(true);
        }}
      />
    );
  }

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

  return (
    <div style={{ padding: "20px", fontFamily: "serif" }}>
      <h1>Aswang Hunters</h1>
      <p>
        <strong>Player:</strong> {playerName}
      </p>
      <p>
        <strong>HP:</strong> {hp}
      </p>
      <p>
        <strong>Inventory:</strong> {inventory.join(", ") || "None"}
      </p>

      <div style={{ margin: "20px 0" }}>
        <p>{node.text.replace("{name}", playerName)}</p>
      </div>

      {node.isEnding ? (
        <button
          onClick={() => {
            setCurrentNode("start");
            setInventory([]);
            setHp(100);
          }}
        >
          Restart Game
        </button>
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
                style={{ display: "block", margin: "10px 0" }}
              >
                {choice.text}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

export default App;

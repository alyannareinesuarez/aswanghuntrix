import { useState } from "react";

export default function StartScreen({ onStart }) {
  const [name, setName] = useState("");

  const handleStart = () => {
    if (name.trim() === "") {
      onStart("Hunter");
    } else {
      onStart(name.trim());
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "70px" }}>
      <h1 style={{ color: "#e5bdbd", fontSize: 44 }}>🌙 Aswang Hunters</h1>
      <p style={{ color: "#c77" }}>Enter your name:</p>
      <input
        type="text"
        value={name}
        placeholder="Your name"
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          maxWidth: 700,
          padding: 20,
          borderRadius: 8,
          border: "1px solid #7b0d0d",
          background: "#111",
          color: "#eee",
          fontSize: 16,
        }}
      />
      <br />
      <button
        onClick={handleStart}
        style={{
          marginTop: 20,
          width: "100%",
          maxWidth: 700,
          padding: 14,
          borderRadius: 8,
          background: "#7b0d0d",
          color: "#fff",
          fontWeight: 700,
          border: "none",
          cursor: "pointer",
        }}
      >
        Start Game
      </button>
    </div>
  );
}

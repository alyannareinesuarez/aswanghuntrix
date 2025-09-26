import { useRef } from "react";

function Name({ onStart }) {
  const audioRef = useRef(null);

  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current
        .play()
        .then(() => console.log("✅ Music started"))
        .catch((err) => console.error("❌ Error playing music:", err));
    }
    onStart(); // move to game
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Enter your name</h2>
      <input type="text" placeholder="Your name..." id="playerName" />
      <button onClick={handleStart}>Start Game</button>

      {/* Background music element */}
      <audio ref={audioRef} loop>
         <source src="/Horror.mp3" type="audio/mpeg" />
      </audio>

    </div>
  );
}

export default Name;

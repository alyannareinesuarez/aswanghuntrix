import { useRef } from "react";

export default function MusicTest() {
  const audioRef = useRef(new Audio("/Horror.mp3")); 
  const playMusic = () => {
    const audio = audioRef.current;
    audio.loop = true;
    audio.play().catch((err) => {
      console.error("Error playing music:", err);
    });
  };

  const stopMusic = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0; // reset
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎵 Music</h2>
      <button onClick={playMusic}>▶️ Play Horror Music</button>
      <button onClick={stopMusic}>⏹ Stop</button>
    </div>
  );
}

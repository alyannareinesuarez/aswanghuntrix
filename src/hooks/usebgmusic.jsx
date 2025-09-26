import { useEffect, useRef } from "react";

export default function useBackgroundMusic(src, volume = 0.5) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Auto play when component mounts
    audio.play().catch((err) =>
      console.warn("Autoplay blocked by browser, will start on user action:", err)
    );

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [src, volume]);

  return audioRef;
}

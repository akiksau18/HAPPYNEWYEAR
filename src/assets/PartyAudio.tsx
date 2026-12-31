
import { useEffect, useRef } from "react";

export default function PartyAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.8;

    const play = async () => {
      try {
        await audio.play();
        console.log("Fireworks audio started!");
      } catch (error) {
        console.log("Autoplay blocked:", error);
      }
    };

    play();

    const resumeAudio = () => {
      play();
      window.removeEventListener("click", resumeAudio);
      window.removeEventListener("keydown", resumeAudio);
    };

    window.addEventListener("click", resumeAudio);
    window.addEventListener("keydown", resumeAudio);

    return () => {
      window.removeEventListener("click", resumeAudio);
      window.removeEventListener("keydown", resumeAudio);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/fireworks.mp3"
      autoPlay
      loop
      preload="auto"
    />
  );
}

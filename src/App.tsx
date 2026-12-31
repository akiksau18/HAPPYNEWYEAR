
import { useState, useRef, useEffect } from "react";
import Fireworks from "./Fireworks";
import "./App.css";

function App() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("to")?.trim() || "YOU";

  const message =
    params.get("message")?.trim() ||
    "Wishing you a year filled with happiness, success, love and unforgettable memories. May 2027 bring you everything you deserve! ❤️";

  const [revealed, setRevealed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.8;

      audio.play().catch(() => {
        console.log("Waiting for visitor interaction to play audio.");
      });
    }
  }, []);

  const revealGreeting = () => {
    const audio = audioRef.current;

    if (audio && audio.paused) {
      audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
      });
    }

    setRevealed(true);
  };

  return (
    <main className="app">
      <audio
        ref={audioRef}
        src="/fireworks.mp3"
        loop
        preload="auto"
      />

      <Fireworks />

      <div className="stars" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">✦</span> NEW YEAR{" "}
          <span>2027</span>
        </div>
        <div className="nav-tag">A NEW BEGINNING</div>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <span />
          THE COUNTDOWN TO A NEW CHAPTER
          <span />
        </div>

        <h1 className="hero-title">
          HELLO,
          <br />
          <span>2027.</span>
        </h1>

        <p className="hero-subtitle">
          New dreams. New beginnings. Endless possibilities.
        </p>

        {!revealed ? (
          <div className="greeting-card">
            <div className="card-symbol">✧</div>

            <p className="card-label">
              A LITTLE SOMETHING FOR YOU
            </p>

            <h2>A special surprise awaits.</h2>

            <p className="card-description">
              Someone has a special New Year wish for you.
              Are you ready to discover it?
            </p>

            <button
              className="primary-button"
              onClick={revealGreeting}
            >
              REVEAL MY GREETING <span>✦</span>
            </button>

            <p className="card-footer">
              MADE WITH ✦ AND GOOD WISHES
            </p>
          </div>
        ) : (
          <div className="greeting-card revealed-card">
            <div className="celebration-icon">🥂</div>

            <p className="card-label">
              A BRAND NEW CHAPTER BEGINS
            </p>

            <h2 className="personal-greeting">
              Happy New Year,
              <br />
              <span>{name}!</span>
            </h2>

            <div className="gold-line" />

            <p className="personal-message">{message}</p>

            <h3 className="wish">
              MAKE EVERY MOMENT COUNT.
            </h3>

            <button
              className="secondary-button"
              onClick={() => setRevealed(false)}
            >
              ↻ VIEW AGAIN
            </button>
          </div>
        )}

        <div className="bottom-note">
          <span>✧</span> HERE'S TO 365 NEW OPPORTUNITIES{" "}
          <span>✧</span>
        </div>
      </section>

      <footer className="footer">
        <span>2027</span> · A YEAR TO REMEMBER
      </footer>
    </main>
  );
}

export default App;


import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  drag: number;
};

type Rocket = {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  color: string;
  trail: { x: number; y: number }[];
};

export default function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let frame = 0;

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const colors = [
      "#FFD700",
      "#FFF2B2",
      "#FFB300",
      "#FFFFFF",
      "#E9A52B",
      "#FF8C42",
      "#F8D568",
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const random = (min: number, max: number) =>
      min + Math.random() * (max - min);

    // Create a large spherical firework explosion
    const explode = (
      x: number,
      y: number,
      color: string,
      power = 1
    ) => {
      const count = Math.floor(random(130, 210) * power);
      const rotation = Math.random() * Math.PI;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rotation;
        const speed = random(2.2, 7) * power;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: random(0.003, 0.008),
          color,
          size: random(1.1, 2.8),
          gravity: random(0.018, 0.045),
          drag: 0.986,
        });
      }

      // Bright white centre sparks
      for (let i = 0; i < 25; i++) {
        particles.push({
          x,
          y,
          vx: random(-2, 2),
          vy: random(-2, 2),
          alpha: 1,
          decay: 0.025,
          color: "#FFFFFF",
          size: random(2, 4),
          gravity: 0.01,
          drag: 0.98,
        });
      }
    };

    // Launch a rocket from the bottom of the screen
    const launchRocket = () => {
      const x = random(width * 0.04, width * 0.96);

      rockets.push({
        x,
        y: height + 10,
        targetY: random(height * 0.08, height * 0.58),
        speed: random(7, 11),
        color: colors[Math.floor(Math.random() * colors.length)],
        trail: [],
      });
    };

    // Draw glowing rocket trail
    const drawRocket = (rocket: Rocket) => {
      rocket.trail.push({ x: rocket.x, y: rocket.y });

      if (rocket.trail.length > 14) {
        rocket.trail.shift();
      }

      ctx.beginPath();

      rocket.trail.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });

      ctx.strokeStyle = rocket.color;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 18;
      ctx.shadowColor = rocket.color;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
    };

    // Add random initial fireworks throughout the sky
    const initialDisplay = () => {
      for (let i = 0; i < 9; i++) {
        explode(
          random(width * 0.06, width * 0.94),
          random(height * 0.06, height * 0.58),
          colors[Math.floor(Math.random() * colors.length)],
          random(0.8, 1.2)
        );
      }
    };

    const animate = () => {
      frame++;

      ctx.clearRect(0, 0, width, height);

      // Animate rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];

        rocket.y -= rocket.speed;
        drawRocket(rocket);

        if (rocket.y <= rocket.targetY) {
          explode(rocket.x, rocket.y, rocket.color, random(0.9, 1.25));
          rockets.splice(i, 1);
        }
      }

      // Animate explosion particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;

        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // Occasional tiny floating golden sparks
      if (frame % 4 === 0) {
        particles.push({
          x: random(0, width),
          y: height + 3,
          vx: random(-0.5, 0.5),
          vy: random(-1.5, -0.5),
          alpha: 0.7,
          decay: 0.008,
          color: "#D4AF37",
          size: random(0.5, 1.5),
          gravity: -0.002,
          drag: 0.99,
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    resize();
    initialDisplay();

    // Continuous full-sky fireworks
    const launchInterval = window.setInterval(() => {
      launchRocket();

      if (Math.random() > 0.25) {
        window.setTimeout(launchRocket, random(150, 450));
      }

      if (Math.random() > 0.4) {
        window.setTimeout(launchRocket, random(400, 850));
      }

      if (Math.random() > 0.75) {
        window.setTimeout(launchRocket, random(500, 1000));
      }
    }, 450);

    animate();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(launchInterval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

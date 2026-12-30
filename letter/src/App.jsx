
import { useEffect, useRef, useState } from "react";
import "./App.css";

const W = 1000;
const H = 780;

const CHARS = "  .,:-~=+*^;!iIl?tfjrxvucznXYUJCLQ0OZmwqpdbkhao#%&@";

const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function drawPetal(ctx, index, time, progress) {
  const angle = (index / 6) * Math.PI * 2;
  const length = 175 + rand(index + 10) * 65;
  const width = 19 + rand(index + 20) * 10;
  const sway = Math.sin(time * 0.0006 + index) * 3;

  ctx.save();
  ctx.rotate(angle);
  ctx.translate(sway, 0);

  const grad = ctx.createLinearGradient(-width, -length, width, 0);
  grad.addColorStop(0, "#310711");
  grad.addColorStop(0.2, "#740b20");
  grad.addColorStop(0.48, "#d3233d");
  grad.addColorStop(0.7, "#9e122a");
  grad.addColorStop(1, "#3b0715");

  ctx.globalAlpha = progress;
  ctx.shadowColor = "#d51c39";
  ctx.shadowBlur = 14;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-width, -length * 0.2, -width * 1.5, -length * 0.5, -width * 0.2, -length * 0.7);
  ctx.bezierCurveTo(width * 0.1, -length * 0.88, width * 0.2, -length, 3, -length);
  ctx.bezierCurveTo(width * 0.5, -length * 0.9, width * 1.2, -length * 0.75, width * 0.7, -length * 0.55);
  ctx.bezierCurveTo(width * 1.1, -length * 0.3, width * 0.7, -length * 0.1, 0, 0);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#4b0819";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Main vein
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.bezierCurveTo(-5, -length * 0.3, 9, -length * 0.65, 3, -length);
  ctx.strokeStyle = "#ff8b79";
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = progress * 0.8;
  ctx.stroke();

  // Fine botanical veins
  for (let j = 0; j < 19; j++) {
    const t = 0.12 + j * 0.041;
    const y = -length * t;
    const spread = width * Math.sin(Math.PI * t);

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(-spread * 0.7, y - 4, -spread, y - 12);
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(spread * 0.7, y - 4, spread, y - 12);

    ctx.strokeStyle = j % 3 === 0 ? "#ff9c82" : "#e34b55";
    ctx.lineWidth = 0.7;
    ctx.globalAlpha = progress * 0.55;
    ctx.stroke();
  }

  // Ruffled edges
  for (let j = 0; j < 10; j++) {
    const t = 0.24 + j * 0.065;
    const y = -length * t;
    const edge = width * Math.sin(Math.PI * t);

    ctx.beginPath();
    ctx.moveTo(edge * 0.6, y);
    ctx.quadraticCurveTo(
      edge * 1.5 + Math.sin(j + index) * 5,
      y - 9,
      edge * 0.8,
      y - 17
    );
    ctx.strokeStyle = "#ff655f";
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = progress * 0.65;
    ctx.stroke();
  }

  ctx.restore();
}

function drawCurledPetal(ctx, index, time, progress) {
  ctx.save();

  const angle = (index / 6) * Math.PI * 2 + 0.5;
  const direction = index % 2 ? 1 : -1;
  const wave = Math.sin(time * 0.0008 + index) * 5;

  ctx.rotate(angle);
  ctx.globalAlpha = progress * 0.95;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.bezierCurveTo(
    direction * 35, -45 + wave,
    direction * 80, -65,
    direction * 55, -120
  );
  ctx.bezierCurveTo(
    direction * 30, -155,
    direction * 65, -175,
    direction * 90, -140
  );

  ctx.strokeStyle = "#410818";
  ctx.lineWidth = 12;
  ctx.stroke();

  ctx.strokeStyle = "#a61932";
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.strokeStyle = "#ff766e";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

function drawStamen(ctx, index, time, progress) {
  const angle = (index / 32) * Math.PI * 2;
  const length = 175 + rand(index + 90) * 125;
  const bend = (rand(index + 200) - 0.5) * 90;
  const sway = Math.sin(time * 0.0008 + index) * 4;

  const ex = Math.cos(angle) * length + bend;
  const ey = Math.sin(angle) * length - 12 + sway;
  const cx = ex * 0.5 + Math.sin(angle) * 20;
  const cy = ey * 0.55 - 24;

  ctx.save();
  ctx.globalAlpha = progress;

  // Filament shadow
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(cx, cy, ex, ey);
  ctx.strokeStyle = "#3c0714";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Delicate filament
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(cx, cy, ex, ey);
  ctx.strokeStyle = index % 3 === 0 ? "#ffb08b" : "#e54b52";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Golden anther
  ctx.translate(ex, ey);
  ctx.rotate(angle);

  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 9);
  glow.addColorStop(0, "#fff0bd");
  glow.addColorStop(0.3, "#dca15d");
  glow.addColorStop(1, "#77351d");

  ctx.fillStyle = glow;
  ctx.shadowColor = "#ffb76c";
  ctx.shadowBlur = 7;

  ctx.beginPath();
  ctx.ellipse(0, 0, 3, 7, 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFlower(ctx, time, progress) {
  ctx.save();
  ctx.translate(500, 310);

  // Atmospheric crimson halo
  const glow = ctx.createRadialGradient(0, -20, 5, 0, -20, 360);
  glow.addColorStop(0, "rgba(185, 15, 42, .22)");
  glow.addColorStop(0.45, "rgba(100, 5, 25, .1)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -20, 360, 0, Math.PI * 2);
  ctx.fill();

  // Back petals
  for (let i = 0; i < 6; i++) {
    drawPetal(ctx, i, time, progress);
  }

  // Naturally curled tips
  for (let i = 0; i < 6; i++) {
    drawCurledPetal(ctx, i, time, progress);
  }

  // Numerous long spider-like stamens
  for (let i = 0; i < 32; i++) {
    drawStamen(ctx, i, time, progress);
  }

  // Flower center
  ctx.globalAlpha = progress;

  const center = ctx.createRadialGradient(0, 0, 1, 0, 0, 24);
  center.addColorStop(0, "#fff0a9");
  center.addColorStop(0.2, "#e7a04e");
  center.addColorStop(0.5, "#bd2037");
  center.addColorStop(1, "#400715");

  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  // Stem
  ctx.globalAlpha = Math.min(1, progress * 1.4);

  const stem = ctx.createLinearGradient(-10, 0, 10, 0);
  stem.addColorStop(0, "#102419");
  stem.addColorStop(0.4, "#35543a");
  stem.addColorStop(0.55, "#82915a");
  stem.addColorStop(1, "#11251a");

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-7, 120, 8, 270, 0, 440);
  ctx.strokeStyle = stem;
  ctx.lineWidth = 12;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-2, 5);
  ctx.bezierCurveTo(-4, 130, 5, 270, -1, 435);
  ctx.strokeStyle = "rgba(176, 193, 119, .4)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Long narrow leaves
  function leaf(side, length, height) {
    ctx.save();
    ctx.translate(0, 315);
    ctx.scale(side, 1);

    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.bezierCurveTo(
      40, 10,
      length * 0.6, -height,
      length, -height * 0.4
    );
    ctx.bezierCurveTo(
      length * 0.5, -height * 0.1,
      60, 100,
      0, 80
    );

    const lg = ctx.createLinearGradient(0, 0, length, -height);
    lg.addColorStop(0, "#10251a");
    lg.addColorStop(0.5, "#526c3e");
    lg.addColorStop(1, "#183322");

    ctx.fillStyle = lg;
    ctx.fill();

    ctx.strokeStyle = "#82966a";
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.quadraticCurveTo(length * 0.4, 20, length, -height * 0.4);
    ctx.strokeStyle = "rgba(170, 194, 125, .5)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();
  }

  leaf(-1, 195, 110);
  leaf(1, 175, 125);

  ctx.restore();
}

function colorFor(r, g, b, brightness) {
  if (brightness < 15) return null;

  // Botanical greens
  if (g > r * 1.12 && g > b * 1.15) {
    if (brightness > 130) return "#a0b77b";
    if (brightness > 75) return "#607c4c";
    return "#29422b";
  }

  // Golden details
  if (r > 140 && g > r * 0.48 && g < r * 0.9 && b < 120) {
    return brightness > 170 ? "#f4c58a" : "#b77b46";
  }

  // Crimson petals
  if (brightness > 190) return "#ffb09a";
  if (brightness > 145) return "#fa6b67";
  if (brightness > 100) return "#db3049";
  if (brightness > 55) return "#95142c";

  return "#4d0a1b";
}

function DigitalFlower({ version }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const buffer = document.createElement("canvas");
    buffer.width = W;
    buffer.height = H;

    const bctx = buffer.getContext("2d");
    if (!bctx) return;

    let frame;
    let start;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const cell = 6;
    const cols = Math.floor(W / cell);
    const rows = Math.floor(H / cell);

    function render(timestamp) {
      if (!start) start = timestamp;

      const elapsed = (timestamp - start) / 1000;
      const progress = Math.min(1, Math.max(0, (elapsed - 0.4) / 5.5));

      // Render flower into pixel buffer
      bctx.fillStyle = "#080508";
      bctx.fillRect(0, 0, W, H);

      // Atmospheric background
      const bg = bctx.createRadialGradient(500, 300, 20, 500, 300, 570);
      bg.addColorStop(0, "#240711");
      bg.addColorStop(0.55, "#10060c");
      bg.addColorStop(1, "#080508");

      bctx.fillStyle = bg;
      bctx.fillRect(0, 0, W, H);

      // Floating crimson particles
      for (let i = 0; i < 110; i++) {
        const x = rand(i + 400) * W;
        const y = rand(i + 800) * H;
        const alpha = 0.1 + (Math.sin(timestamp * 0.0007 + i) + 1) * 0.1;

        bctx.fillStyle = `rgba(213, 43, 65, ${alpha})`;
        bctx.fillRect(x, y, 1.5, 1.5);
      }

      drawFlower(bctx, timestamp, progress);

      const data = bctx.getImageData(0, 0, W, H).data;

      ctx.fillStyle = "#080508";
      ctx.fillRect(0, 0, width, height);

      const scaleX = width / W;
      const scaleY = height / H;
      const fontSize = Math.max(5, cell * scaleX * 1.15);

      ctx.font = `500 ${fontSize}px "DM Mono", monospace`;
      ctx.textBaseline = "top";

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const px = Math.min(W - 1, col * cell + 3);
          const py = Math.min(H - 1, row * cell + 3);
          const pos = (py * W + px) * 4;

          const r = data[pos];
          const g = data[pos + 1];
          const b = data[pos + 2];

          const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

          if (brightness < 18) continue;

          const color = colorFor(r, g, b, brightness);
          if (!color) continue;

          const normalized = Math.min(1, brightness / 255);
          const charIndex = Math.floor(normalized * (CHARS.length - 1));
          const character = CHARS[charIndex];

          const seed = rand(row * 1000 + col * 7 + 23);
          const reveal = progress * 1.15;

          if (seed > reveal) continue;

          ctx.fillStyle = color;
          ctx.globalAlpha = Math.min(1, 0.5 + normalized * 0.7);

          ctx.fillText(
            character,
            col * cell * scaleX,
            row * cell * scaleY
          );
        }
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(render);
    }

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [version]);

  return <canvas ref={canvasRef} className="ascii-flower" />;
}

export default function App() {
  const [version, setVersion] = useState(0);

  return (
    <main className="page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-symbol">✳</span>
          <span>CHAPTER 2027</span>
        </div>

        <div className="topbar-date">
          DECEMBER 31, 2026
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            A YEAR ENDS. ANOTHER BEGINS.
            <span />
          </div>

          <h1>
            HAPPY NEW
            <span>YEAR.</span>
          </h1>
        </div>

        <div className="flower-container">
          <div className="flower-label flower-label-left">
            <span>01 / BOTANICAL STUDY</span>
            <span>LYCORIS RADIATA</span>
          </div>

          <div className="flower-stage">
            <DigitalFlower version={version} />
          </div>

          <div className="flower-label flower-label-right">
            <span>RED SPIDER LILY</span>
            <span>CRIMSON COLLECTION</span>
          </div>
        </div>

        <button
          className="replay"
          onClick={() => setVersion((v) => v + 1)}
        >
          <span className="replay-icon">↻</span>
          REPLAY THE BLOOM
        </button>

        <div className="scroll-hint">
          <span>SCROLL TO READ THE LETTER</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </section>

      <section className="letter-section">
        <div className="section-index">
          <span>02</span>
          <span>WORDS FROM THE HEART</span>
          <span>2026 — 2027</span>
        </div>

        <article className="letter">
          <div className="letter-top">
            <span>PERSONAL LETTER</span>
            <span>31 / 12 / 2026</span>
          </div>

          <div className="letter-decoration">✳</div>

          <p className="letter-kicker">
            TO ALL THE BEAUTIFUL SOULS,
          </p>

          <div className="letter-body">
            <p>
              Hi, everyone! Before 2026 comes to an end, I just want to express my heartfelt gratitude to everyone who stood by me throughout the year. To those who supported me, made me laugh, kept me company, helped me through tough days, and stayed despite the misunderstandings and rocky roads, thank you. I appreciate every little gesture, spontaneous hangout, and simple moment we've shared more than words can express. I'm truly grateful that, through all the highs and lows, we still get to make memories together. Here's to another year of friendship, growth, and looking out for one another!
            </p>
          </div>
        </article>
      </section>

      <footer className="footer">
        <div className="footer-line" />

        <div className="footer-content">
          <span>MADE WITH CODE & GRATITUDE</span>
          <span className="footer-symbol">✳</span>
          <span>THANKS BE TO GOD</span>
        </div>

        <div className="footer-year">
          2026 <span>—</span> 2027
        </div>
      </footer>
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { BOARD_W, BOARD_H, createGame, movePaddle, stepGame, drawGame } from "./brickGame.mjs";
import { unlockInterfaceAudio, playSaverBounce } from "./interfaceSound";
import "./arcade.css";


export function ScreenEffects({ idleEnabled, saverActive, saverTypes, delaySeconds = 90, sound = true, onDismiss, onStart }) {
  const [loading, setLoading] = useState(false);
  const lastActivity = useRef(0);

  useEffect(() => {
    window.addEventListener("pointerdown", unlockInterfaceAudio, { passive: true });
    window.addEventListener("keydown", unlockInterfaceAudio);
    return () => {
      window.removeEventListener("pointerdown", unlockInterfaceAudio);
      window.removeEventListener("keydown", unlockInterfaceAudio);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("portfolio-boot-seen")) return;
      sessionStorage.setItem("portfolio-boot-seen", "1");
    } catch {}
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    lastActivity.current = Date.now();
    if (!idleEnabled || saverActive) return;
    const activity = () => { lastActivity.current = Date.now(); };
    const timer = window.setInterval(() => {
      // Do not start while someone is using an embedded preview.
      if (document.activeElement?.tagName === "IFRAME") activity();
      if (!document.hidden && Date.now() - lastActivity.current >= delaySeconds * 1000) {
        onStart();
        activity();
      }
    }, 1000);
    const focus = () => activity();
    window.addEventListener("focus", focus);
    window.addEventListener("pointermove", activity, { passive: true });
    window.addEventListener("pointerdown", activity, { passive: true });
    window.addEventListener("keydown", activity);
    window.addEventListener("scroll", activity, { passive: true, capture: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", focus);
      window.removeEventListener("pointermove", activity);
      window.removeEventListener("pointerdown", activity);
      window.removeEventListener("keydown", activity);
      window.removeEventListener("scroll", activity, true);
    };
  }, [idleEnabled, saverActive, onStart, delaySeconds]);

  useEffect(() => {
    if (!saverActive) return;
    const started = Date.now();
    const key = (event) => {
      event.preventDefault();
      onDismiss();
    };
    const move = () => { if (Date.now() - started > 500) onDismiss(); };
    const visibility = () => { if (!document.hidden) onDismiss(); };
    window.addEventListener("keydown", key);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("focus", onDismiss);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("focus", onDismiss);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [saverActive, onDismiss]);

  return <>
    {loading && <div className="portfolio-boot" role="status" aria-label="Loading portfolio">
      <div className="boot-mark">DS<span>_</span></div>
      <div className="boot-progress"><i /></div>
      <small>Starting workspace</small>
    </div>}
    {saverActive && <Saver types={saverTypes} sound={sound} onDismiss={onDismiss} />}
  </>;
}

function Saver({ types, sound, onDismiss }) {
  const [index, setIndex] = useState(0);
  const list = types?.length ? types : ["baseball"];

  useEffect(() => {
    if (list.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => i + 1), 20000);
    return () => clearInterval(timer);
  }, [list.length]);

  const type = list[index % list.length];
  return type === "baseball"
    ? <ScreensaverVisual onDismiss={onDismiss} sound={sound} />
    : <CanvasSaver key={type} type={type} onDismiss={onDismiss} />;
}

function CanvasSaver({ type, onDismiss }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const width = (el.width = window.innerWidth);
    const height = (el.height = window.innerHeight);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: 220 }, () => ({ x: Math.random() - .5, y: Math.random() - .5, z: Math.random() }));
    const drops = Array.from({ length: Math.ceil(width / 16) }, () => Math.random() * -40);
    let sparks = [];
    const logo = { x: 40, y: 80, vx: 2.2, vy: 1.8, hue: 170 };
    let frame, last = 0;
    ctx.fillStyle = "#05070d";
    ctx.fillRect(0, 0, width, height);
    const paint = (now) => {
      if (!still) frame = requestAnimationFrame(paint);
      if (now - last < 33) return;
      last = now;
      ctx.fillStyle = type === "logo" ? "#05070d" : "rgba(5,7,13,.18)";
      ctx.fillRect(0, 0, width, height);
      if (type === "stars") {
        for (const star of stars) {
          star.z -= .006;
          if (star.z <= .02) star.z = 1;
          const size = (1 - star.z) * 4 + .5;
          ctx.fillStyle = `hsl(${190 + star.x * 120} 90% ${60 + (1 - star.z) * 35}%)`;
          ctx.fillRect(width / 2 + (star.x / star.z) * width / 2, height / 2 + (star.y / star.z) * height / 2, size, size);
        }
      } else if (type === "code") {
        ctx.font = "15px monospace";
        ctx.fillStyle = "#4ee1d6";
        drops.forEach((row, i) => {
          ctx.fillText(String.fromCharCode(0x30a0 + Math.floor(Math.random() * 96)), i * 16, row * 16);
          drops[i] = row * 16 > height && Math.random() > .97 ? 0 : row + 1;
        });
      } else if (type === "waves") {
        for (let line = 0; line < 7; line++) {
          ctx.strokeStyle = `hsl(${170 + line * 28} 90% 62%)`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x <= width; x += 12) {
            const y = height / 2 + Math.sin(x / 140 + now / 900 + line * .6) * (40 + line * 16) * Math.sin(now / 2400 + line);
            if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
      } else if (type === "fireworks") {
        if (Math.random() < .05 || (still && !sparks.length)) {
          const x = Math.random() * width, y = height * (.15 + Math.random() * .5), hue = Math.random() * 360;
          for (let i = 0; i < 70; i++) {
            const angle = (i / 70) * Math.PI * 2, speed = 1 + Math.random() * 4;
            sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, hue, life: 45 });
          }
        }
        sparks = sparks.filter((spark) => spark.life-- > 0);
        for (const spark of sparks) {
          spark.x += spark.vx;
          spark.y += spark.vy;
          spark.vy += .05;
          ctx.fillStyle = `hsl(${spark.hue} 95% 65%)`;
          ctx.fillRect(spark.x, spark.y, 3, 3);
        }
      } else {
        ctx.font = "bold 34px monospace";
        const w = ctx.measureText("Dhruv\u2019s OS").width;
        logo.x += logo.vx;
        logo.y += logo.vy;
        if (logo.x <= 0 || logo.x + w >= width) { logo.vx *= -1; logo.hue += 55; }
        if (logo.y <= 34 || logo.y >= height) { logo.vy *= -1; logo.hue += 55; }
        ctx.fillStyle = `hsl(${logo.hue} 80% 65%)`;
        ctx.fillText("Dhruv\u2019s OS", logo.x, logo.y);
      }
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [type]);

  return (
    <button autoFocus type="button" className="portfolio-saver" onClick={onDismiss} aria-label="Dismiss screensaver">
      <canvas ref={canvas} style={{ display: "block", width: "100%", height: "100%" }} aria-hidden="true" />
    </button>
  );
}

export function ScreensaverVisual({ onDismiss, sound = true }) {
  const stage = useRef(null);
  const packet = useRef(null);
  const face = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, x = 36, y = 64, vx = 150, vy = 0;
    const paint = (now) => {
      const box = stage.current, sprite = packet.current;
      if (!box || !sprite) return;
      const maxX = Math.max(0, box.clientWidth - sprite.offsetWidth);
      const maxY = Math.max(0, box.clientHeight - sprite.offsetHeight);
      if (reduced.matches) {
        sprite.style.transform = `translate(${maxX / 2}px, ${maxY / 2}px)`;
        return;
      }
      const dt = last ? Math.min(.04, (now - last) / 1000) : 0;
      last = now;
      x += vx * dt;
      vy += 650 * dt;
      y += vy * dt;
      let hit = false;
      if (x <= 0 || x >= maxX) { x = Math.max(0, Math.min(maxX, x)); vx = x <= 0 ? Math.abs(vx) : -Math.abs(vx); hit = true; }
      if (y <= 0 && vy < 0) { y = 0; vy = Math.abs(vy); hit = true; }
      if (y >= maxY && vy > 0) {
        y = maxY;
        vy = -Math.sqrt(2 * 650 * Math.max(40, maxY * .72));
        hit = true;
      }
      if (hit && maxX && maxY) {
        if (sound) playSaverBounce();
        face.current?.animate([{ transform: "scale(1)" }, { transform: "scale(.82, 1.12)" }, { transform: "scale(1)" }], { duration: 220 });
      }
      sprite.style.transform = `translate(${x}px, ${y}px)`;
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [sound]);

  return <button ref={stage} autoFocus type="button" className="portfolio-saver" onClick={onDismiss}
    aria-label="Dismiss screensaver">
    <div className="saver-grid" aria-hidden="true" />
    <span ref={packet} className="saver-ball" aria-hidden="true"><span ref={face}>
      <svg viewBox="0 0 40 40" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <path fill="#958c71" d="M14 1h12v2h5v3h4v4h3v5h2v12h-2v5h-4v4h-5v3H13v-2H8v-3H4v-5H2V15h2v-5h4V6h5V3h1z" />
        <path fill="#e6d9b5" d="M14 2h12v2h5v3h4v4h3v15h-3v5h-4v4h-5v2H14v-2H9v-4H6v-5H4V15h2v-5h4V6h4z" />
        <path fill="#f7ebc9" d="M14 4h11v3h-8v3h-5v5H8v9H6V15h3v-5h5z" />
        <path fill="#a95040" d="M10 6h3v4h3v4h2v5h1v5h-2v5h-3v4h-3v3H9v-3h3v-4h3v-5h2v-5h-2v-5h-2v-4h-3zM29 4h3v4h-3v4h-3v5h-2v6h2v5h3v4h3v3h-3v-3h-3v-4h-3v-5h-1v-6h2v-5h3V8h2z" />
        <path fill="#c96b50" d="M9 9h5v2H9zm3 5h5v2h-5zm2 6h5v2h-5zm-1 6h5v2h-5zm-3 5h5v2h-5zm17-21h5v2h-5zm-3 5h5v2h-5zm-2 6h5v2h-5zm2 6h5v2h-5zm3 5h5v2h-5z" />
      </svg>
    </span></span>
  </button>;
}

export function TileArcade({ paused }) {
  const canvas = useRef(null);
  const game = useRef(null);
  const [status, setStatus] = useState("playing");
  const [stats, setStats] = useState({ score: 0, lives: 3 });
  const [best, setBest] = useState(0);

  useEffect(() => {
    game.current = createGame();
    game.current.status = "playing";
    const ctx = canvas.current?.getContext("2d");
    if (ctx) drawGame(ctx, game.current);
    canvas.current?.focus({ preventScroll: true });
    try { setBest(Number(localStorage.getItem("portfolio-brick-best")) || 0); } catch {}
  }, []);

  useEffect(() => {
    if (status !== "ready" || paused) return;
    const timer = window.setTimeout(() => {
      if (game.current?.status === "ready") {
        game.current.status = "playing";
        setStatus("playing");
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [status, paused]);

  useEffect(() => {
    if (paused || status !== "playing") return;
    let frame, previous = 0;
    let lastScore = game.current?.score, lastLives = game.current?.lives;
    const tick = (now) => {
      const current = game.current;
      const ctx = canvas.current?.getContext("2d");
      if (!current || !ctx) return;
      if (previous) stepGame(current, Math.min(.04, (now - previous) / 1000));
      previous = now;
      drawGame(ctx, current);
      if (lastScore !== current.score || lastLives !== current.lives) {
        lastScore = current.score;
        lastLives = current.lives;
        setStats({ score: lastScore, lives: lastLives });
      }
      if (current.status !== "playing") {
        setStatus(current.status);
        if (current.status === "won" || current.status === "lost") {
          setBest(old => {
            const value = Math.max(old, current.score);
            try { localStorage.setItem("portfolio-brick-best", String(value)); } catch {}
            return value;
          });
        }
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status, paused]);

  function launch() {
    if (!game.current || game.current.status === "won" || game.current.status === "lost") {
      game.current = createGame();
      setStats({ score: 0, lives: 3 });
    }
    game.current.status = "playing";
    setStatus("playing");
    canvas.current?.focus();
  }

  function move(event) {
    if (!game.current || paused) return;
    const bounds = canvas.current.getBoundingClientRect();
    movePaddle(game.current, (event.clientX - bounds.left) / bounds.width * BOARD_W);
    const ctx = canvas.current.getContext("2d");
    if (ctx) drawGame(ctx, game.current);
  }

  function pause() {
    if (!game.current) return;
    game.current.status = "paused";
    game.current.keys = {};
    setStatus("paused");
  }

  const hold = (key, down) => { if (game.current) game.current.keys[key] = down; };
  const toggle = () => (game.current?.status === "playing" || game.current?.status === "ready" ? pause() : launch());

  function restart() {
    game.current = createGame();
    setStats({ score: 0, lives: 3 });
    launch();
  }

  // Keys work whenever the arcade is the front window, even after clicking a button.
  useEffect(() => {
    if (paused) return;
    const onKey = (event) => {
      if (event.target.closest?.("input, textarea, select")) return;
      const k = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const direction = k === "ArrowLeft" || k === "a" ? "ArrowLeft" : k === "ArrowRight" || k === "d" ? "ArrowRight" : null;
      if (direction) {
        event.preventDefault();
        hold(direction, event.type === "keydown");
      } else if (k === " " && event.type === "keydown" && !event.repeat && !event.target.closest?.("button")) {
        event.preventDefault();
        toggle();
      }
    };
    const release = () => { if (game.current) game.current.keys = {}; };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("blur", release);
    return () => {
      release();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", release);
    };
  });

  const holdButton = (direction, label, text) => (
    <button type="button" aria-label={label}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); hold(direction, true); }}
      onPointerUp={() => hold(direction, false)} onPointerCancel={() => hold(direction, false)}
      onLostPointerCapture={() => hold(direction, false)} onContextMenu={(event) => event.preventDefault()}>
      {text}
    </button>
  );

  return <div className="tile-arcade">
    <div className="arcade-heading"><div><small>PORTFOLIO ARCADE</small><h2>Brick Breaker</h2></div><span>ARCADE</span></div>
    <p>Move the paddle with your finger, mouse, or arrow keys. Bounce the ball to clear every brick.</p>
    <div className="arcade-stats">
      <div><small>Score</small><strong>{stats.score}</strong></div>
      <div><small>Lives</small><strong>{stats.lives}</strong></div>
      <div><small>Best</small><strong>{best}</strong></div>
    </div>
    <canvas ref={canvas} className="brick-canvas" width={BOARD_W} height={BOARD_H} tabIndex={0}
      aria-label="Brick Breaker board. Use left and right arrow keys or A and D to move."
      onPointerMove={move} onPointerDown={(event) => {
        move(event);
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      />
    <div className="arcade-actions">
      {holdButton("ArrowLeft", "Move left", "\u25C0")}
      <button type="button" onClick={toggle}>{status === "playing" || status === "ready" ? "Pause" : status === "paused" ? "Resume" : "Play"}</button>
      {holdButton("ArrowRight", "Move right", "\u25B6")}
      <button type="button" onClick={restart}>Restart</button>
      <span role="status">{status === "won" ? "All bricks cleared!" : status === "lost" ? "Game over" : status === "paused" ? "Paused" : status === "ready" && stats.lives < 3 ? "Ready for the next ball" : ""}</span>
    </div>
  </div>;
}

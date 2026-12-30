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
    {saverActive && <ScreensaverVisual types={saverTypes} sound={sound} onDismiss={onDismiss} />}
  </>;
}

// Bouncing screensaver objects. Every selected one shares the same screen.
const SPRITES = {
  baseball: (
    <svg viewBox="0 0 40 40" shapeRendering="crispEdges">
        <path fill="#958c71" d="M14 1h12v2h5v3h4v4h3v5h2v12h-2v5h-4v4h-5v3H13v-2H8v-3H4v-5H2V15h2v-5h4V6h5V3h1z" />
        <path fill="#e6d9b5" d="M14 2h12v2h5v3h4v4h3v15h-3v5h-4v4h-5v2H14v-2H9v-4H6v-5H4V15h2v-5h4V6h4z" />
        <path fill="#f7ebc9" d="M14 4h11v3h-8v3h-5v5H8v9H6V15h3v-5h5z" />
        <path fill="#a95040" d="M10 6h3v4h3v4h2v5h1v5h-2v5h-3v4h-3v3H9v-3h3v-4h3v-5h2v-5h-2v-5h-2v-4h-3zM29 4h3v4h-3v4h-3v5h-2v6h2v5h3v4h3v3h-3v-3h-3v-4h-3v-5h-1v-6h2v-5h3V8h2z" />
        <path fill="#c96b50" d="M9 9h5v2H9zm3 5h5v2h-5zm2 6h5v2h-5zm-1 6h5v2h-5zm-3 5h5v2h-5zm17-21h5v2h-5zm-3 5h5v2h-5zm-2 6h5v2h-5zm2 6h5v2h-5zm3 5h5v2h-5z" />
      </svg>
  ),
  cap: (
    <svg viewBox="0 0 40 40">
      <path d="M5 27c0-11 6-18 14-18s14 7 14 18z" fill="#2563eb" />
      <path d="M19 9c-5 3-7 10-7 18h14c0-8-2-15-7-18z" fill="#3b82f6" />
      <path d="M22 25c8-1 15 1 17 5 0 2-2 2-4 2H22z" fill="#1e40af" />
      <circle cx="19" cy="9" r="2.5" fill="#1e40af" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 40 40">
      <rect x="10" y="2" width="20" height="36" rx="5" fill="#111827" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="13" y="7" width="14" height="25" rx="2" fill="#38bdf8" />
      <path d="M13 24l14-12v18a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z" fill="#818cf8" />
      <rect x="17" y="34" width="6" height="1.5" rx=".75" fill="#cbd5e1" />
    </svg>
  ),
  headphones: (
    <svg viewBox="0 0 40 40">
      <path d="M7 24v-4a13 13 0 0 1 26 0v4" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
      <rect x="3" y="21" width="10" height="16" rx="4" fill="#ef4444" />
      <rect x="27" y="21" width="10" height="16" rx="4" fill="#ef4444" />
      <path d="M13 24v10M27 24v10" stroke="#7f1d1d" strokeWidth="3" />
    </svg>
  ),
  controller: (
    <svg viewBox="0 0 40 40">
      <path d="M11 11h18c6 0 9 9 9 17 0 7-6 7-10 1l-2-3H14l-2 3c-4 6-10 6-10-1 0-8 3-17 9-17z" fill="#8b5cf6" />
      <path d="M11 15v8M7 19h8" stroke="#fff" strokeWidth="3" />
      <circle cx="28" cy="17" r="2.2" fill="#fde047" />
      <circle cx="31" cy="22" r="2.2" fill="#f472b6" />
    </svg>
  ),
  mug: (
    <svg viewBox="0 0 40 40">
      <path d="M28 18h3a6 6 0 0 1 0 12h-3" fill="none" stroke="#f59e0b" strokeWidth="4" />
      <path d="M7 13h23v19a6 6 0 0 1-6 6H13a6 6 0 0 1-6-6z" fill="#f59e0b" />
      <rect x="7" y="13" width="23" height="4" fill="#78350f" />
      <path d="M14 9c-3-3 2-4 0-7M22 9c-3-3 2-4 0-7" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

export function ScreensaverVisual({ types, onDismiss, sound = true }) {
  const stage = useRef(null);
  const sprites = useRef([]);
  const chosen = (types || []).filter((id) => SPRITES[id]);
  const list = chosen.length ? chosen : ["baseball"];
  const key = list.join();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const count = key.split(",").length;
    const balls = Array.from({ length: count }, (_, i) => ({
      x: null, y: 40 + (i % 3) * 70, vx: (i % 2 ? -1 : 1) * (130 + i * 18), vy: 0, height: .78 - (i % 4) * .09,
    }));
    let frame = 0, last = 0;
    const paint = (now) => {
      const box = stage.current;
      if (!box) return;
      const dt = last ? Math.min(.04, (now - last) / 1000) : 0;
      last = now;
      balls.forEach((ball, i) => {
        const sprite = sprites.current[i];
        if (!sprite) return;
        const maxX = Math.max(0, box.clientWidth - sprite.offsetWidth);
        const maxY = Math.max(0, box.clientHeight - sprite.offsetHeight);
        if (ball.x === null) ball.x = (maxX * (i + .5)) / count;
        if (!reduced.matches) {
          ball.x += ball.vx * dt;
          ball.vy += 650 * dt;
          ball.y += ball.vy * dt;
          let hit = false;
          if (ball.x <= 0 || ball.x >= maxX) { ball.vx = ball.x <= 0 ? Math.abs(ball.vx) : -Math.abs(ball.vx); ball.x = Math.max(0, Math.min(maxX, ball.x)); hit = true; }
          if (ball.y >= maxY && ball.vy > 0) { ball.y = maxY; ball.vy = -Math.sqrt(1300 * Math.max(40, maxY * ball.height)); hit = true; }
          if (hit) {
            if (sound && i === 0) playSaverBounce();
            sprite.firstChild?.animate([{ transform: "scale(1)" }, { transform: "scale(.82, 1.12)" }, { transform: "scale(1)" }], { duration: 220 });
          }
        }
        sprite.style.transform = `translate(${ball.x}px, ${ball.y}px)`;
      });
      if (!reduced.matches) frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [key, sound]);

  return (
    <button ref={stage} autoFocus type="button" className="portfolio-saver" onClick={onDismiss} aria-label="Dismiss screensaver">
      <div className="saver-grid" aria-hidden="true" />
      {list.map((id, i) => (
        <span key={id} ref={(node) => { sprites.current[i] = node; }} className="saver-ball" style={{ left: 0, top: 0 }} aria-hidden="true">
          <span>{SPRITES[id]}</span>
        </span>
      ))}
    </button>
  );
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

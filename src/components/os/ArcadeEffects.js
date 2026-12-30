"use client";

import { useEffect, useRef, useState } from "react";
import { BOARD_W, BOARD_H, createGame, movePaddle, stepGame, drawGame } from "./brickGame.mjs";
import { unlockInterfaceAudio, playSaverBounce } from "./interfaceSound";
import "./arcade.css";

const IDLE_MS = 90000;
const MOBILE_IDLE_MS = 90000;

export function ScreenEffects({ idleEnabled, saverActive, onDismiss, onStart }) {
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
      const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      const idleLimit = mobile ? MOBILE_IDLE_MS : IDLE_MS;
      if (!document.hidden && Date.now() - lastActivity.current >= idleLimit) {
        onStart();
        activity();
      }
    }, 1000);
    let blurTimer;
    const blur = () => { if (!window.matchMedia("(pointer: coarse)").matches) blurTimer = window.setTimeout(onStart, 5000); };
    const focus = () => {
      clearTimeout(blurTimer);
      activity();
    };
    window.addEventListener("blur", blur);
    window.addEventListener("focus", focus);
    window.addEventListener("pointermove", activity, { passive: true });
    window.addEventListener("pointerdown", activity, { passive: true });
    window.addEventListener("keydown", activity);
    window.addEventListener("scroll", activity, { passive: true });
    return () => {
      clearInterval(timer);
      clearTimeout(blurTimer);
      window.removeEventListener("blur", blur);
      window.removeEventListener("focus", focus);
      window.removeEventListener("pointermove", activity);
      window.removeEventListener("pointerdown", activity);
      window.removeEventListener("keydown", activity);
      window.removeEventListener("scroll", activity);
    };
  }, [idleEnabled, saverActive, onStart]);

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
    {saverActive && <ScreensaverVisual onDismiss={onDismiss} />}
  </>;
}

export function ScreensaverVisual({ onDismiss }) {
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
        playSaverBounce();
        face.current?.animate([{ transform: "scale(1)" }, { transform: "scale(.82, 1.12)" }, { transform: "scale(1)" }], { duration: 220 });
      }
      sprite.style.transform = `translate(${x}px, ${y}px)`;
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, []);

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

  function key(event, down) {
    if (!game.current) return;
    const k = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (["ArrowLeft", "ArrowRight", "a", "d"].includes(k)) {
      event.preventDefault();
      game.current.keys[k] = down;
    }
  }

  function pause() {
    if (!game.current) return;
    game.current.status = "paused";
    game.current.keys = {};
    setStatus("paused");
  }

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
      onKeyDown={event => key(event, true)} onKeyUp={event => key(event, false)}
      onBlur={() => { if (game.current) game.current.keys = {}; }} />
    <div className="arcade-actions">
      {status === "playing" ? <button type="button" onClick={pause}>Pause</button> :
        status !== "ready" && <button type="button" onClick={launch}>{status === "paused" ? "Resume" : "Play again"}</button>}
      <span role="status">{status === "won" ? "All bricks cleared!" : status === "lost" ? "Game over" : status === "paused" ? "Paused" : status === "ready" && stats.lives < 3 ? "Ready for the next ball" : ""}</span>
    </div>
  </div>;
}

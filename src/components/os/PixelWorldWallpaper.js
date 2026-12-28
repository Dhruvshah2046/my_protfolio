"use client";

import { useEffect, useRef, useState } from "react";
import { WIDTH, HEIGHT, drawScene, drawMotion, getActivity } from "./pixelScene.mjs";
import { MOBILE_WIDTH, MOBILE_HEIGHT, drawMobileRoom, drawMobileMotion } from "./pixelMobileScene.mjs";
import { playInterfaceClick } from "./interfaceSound";

const PREVIEW_DAY_MS = 20000;
const PREVIEW_HOURS = [7, 10, 12, 14, 16, 18, 19, 23];

export default function PixelWorldWallpaper({ onOpenWindow }) {
  const canvasRef = useRef(null);
  const mobileCanvasRef = useRef(null);
  const [lampOn, setLampOn] = useState(true);
  const sway = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const mobileCtx = mobileCanvasRef.current?.getContext("2d");
    if (!ctx || !mobileCtx) return;
    const makeRoom = (sleeping) => {
      const room = document.createElement("canvas");
      room.width = WIDTH;
      room.height = HEIGHT;
      const context = room.getContext("2d");
      if (context) drawScene(context, { lampOn, sleeping });
      return room;
    };
    const awakeRoom = makeRoom(false);
    const sleepRoom = makeRoom(true);
    const makeMobileRoom = (sleeping) => {
      const room = document.createElement("canvas");
      room.width = MOBILE_WIDTH;
      room.height = MOBILE_HEIGHT;
      const context = room.getContext("2d");
      if (context) drawMobileRoom(context, { lampOn, sleeping });
      return room;
    };
    const mobileAwake = makeMobileRoom(false);
    const mobileSleep = makeMobileRoom(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(max-width: 767px)");
    const preview = new URLSearchParams(window.location.search).get("preview") === "day";
    const start = performance.now();
    let frame = 0;
    let last = -Infinity;
    const activeCanvas = () => phone.matches ? mobileCanvasRef.current : canvas;
    let bounds = activeCanvas().getBoundingClientRect();
    const resize = () => { bounds = activeCanvas().getBoundingClientRect(); };
    const scenePoint = (event) => {
      if (!bounds.width || !bounds.height) return null;
      const w = phone.matches ? MOBILE_WIDTH : WIDTH;
      const h = phone.matches ? MOBILE_HEIGHT : HEIGHT;
      const scale = Math.max(bounds.width / w, bounds.height / h);
      return {
        x: (event.clientX - bounds.left - (bounds.width - w * scale) / 2) / scale,
        y: (event.clientY - bounds.top - (bounds.height - h * scale) / 2) / scale,
      };
    };
    const isOverlay = (event) => event.target instanceof Element &&
      !!event.target.closest("button, a, section, header, aside, [role='dialog'], [data-wallpaper-overlay]");
    const monitorShortcut = (point) => {
      if (phone.matches || !point || point.x < 250 || point.x > 277) return null;
      if (point.y >= 120 && point.y < 128) return "projects";
      if (point.y >= 128 && point.y < 136) return "journal";
      if (point.y >= 136 && point.y < 146) return "stack";
      return null;
    };
    const move = (event) => {
      const p = scenePoint(event);
      document.documentElement.classList.toggle("pixel-workspace-hover", !isOverlay(event) && !!monitorShortcut(p));
      const near = p && p.y >= 135 && p.y <= 165 && [90, 326].some((x) => Math.abs(p.x - x) < 18);
      sway.current = near ? Math.max(-2, Math.min(2, (p.x - (p.x < 200 ? 90 : 326)) / 5)) : 0;
    };
    const down = (event) => {
      if (isOverlay(event)) return;
      const p = scenePoint(event);
      const shortcut = monitorShortcut(p);
      if (shortcut) {
        if (onOpenWindow) onOpenWindow(shortcut);
        else window.location.assign(shortcut === "journal" ? "/blog" : `/?workspace=${shortcut}`);
        return;
      }
      const lampHit = p && (phone.matches
        ? p.x >= 12 && p.x <= 40 && p.y >= 229 && p.y <= 263
        : p.x >= 137 && p.x <= 158 && p.y >= 124 && p.y <= 169);
      if (lampHit) {
        playInterfaceClick();
        setLampOn((on) => !on);
      }
    };
    const leave = () => {
      sway.current = 0;
      document.documentElement.classList.remove("pixel-workspace-hover");
    };
    const paint = (now) => {
      if (now - last >= 90) {
        last = now;
        const elapsed = now - start;
        const date = preview
          ? new Date(2026, 0, 1, PREVIEW_HOURS[Math.floor(elapsed / PREVIEW_DAY_MS * PREVIEW_HOURS.length) % PREVIEW_HOURS.length])
          : new Date();
        const activity = getActivity(date, lampOn);
        const animationTime = reduced.matches ? 0 : elapsed / 1000;
        if (phone.matches) {
          mobileCtx.drawImage(activity === "sleep" ? mobileSleep : mobileAwake, 0, 0);
          drawMobileMotion(mobileCtx, animationTime, { lampOn, activity, hour: date.getHours() });
        } else {
          ctx.drawImage(activity === "sleep" ? sleepRoom : awakeRoom, 0, 0);
          drawMotion(ctx, animationTime, {
            lampOn, activity, hour: date.getHours(), plantSway: reduced.matches ? 0 : sway.current,
          });
        }
      }
      if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(paint);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = -Infinity;
      frame = requestAnimationFrame(paint);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("resize", resize);
    phone.addEventListener("change", resize);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", restart);
    reduced.addEventListener("change", restart);
    const clockRefresh = window.setInterval(() => {
      if (reduced.matches && !document.hidden) restart();
    }, preview ? 2500 : 60000);
    restart();
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(clockRefresh);
      document.documentElement.classList.remove("pixel-workspace-hover");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("resize", resize);
      phone.removeEventListener("change", resize);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", restart);
      reduced.removeEventListener("change", restart);
    };
  }, [lampOn, onOpenWindow]);

  return (
    <>
      <div aria-hidden="true" className="pixel-room-wallpaper">
        <canvas className="pixel-desktop-canvas" ref={canvasRef} width={WIDTH} height={HEIGHT} />
        <canvas className="pixel-mobile-canvas" ref={mobileCanvasRef} width={MOBILE_WIDTH} height={MOBILE_HEIGHT} />
      </div>
      <button className="pixel-room-accessible-switch" type="button" onClick={() => setLampOn((on) => !on)} aria-pressed={lampOn}>
        Lamp {lampOn ? "on" : "off"}
      </button>
      <style>{`
        .pixel-room-wallpaper { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; background: #1c201b url('/pixel-room.svg') center / cover no-repeat; }
        .pixel-room-wallpaper canvas { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center; image-rendering: pixelated; }
        .pixel-room-wallpaper .pixel-mobile-canvas { display: none; }
        html.pixel-workspace-hover, html.pixel-workspace-hover main { cursor: pointer; }
        .pixel-room-accessible-switch { position: fixed; top: 38px; left: 8px; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
        .pixel-room-accessible-switch:focus-visible { z-index: 2002; width: auto; height: auto; clip-path: none; padding: 6px 10px; background: #28251f; color: #f4e3bc; }
        @media (max-width: 767px) {
          .pixel-room-wallpaper { background-image: url('/pixel-mobile-room.svg'); }
          .pixel-room-wallpaper .pixel-desktop-canvas { display: none; }
          .pixel-room-wallpaper .pixel-mobile-canvas { display: block; }
        }
      `}</style>
    </>
  );
}

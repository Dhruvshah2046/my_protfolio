// Run from the project folder:  node apply-changes.mjs
// Safe to run more than once. Edits only the lines listed here.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const os = "src/components/os/";
const css = "src/app/globals.css";
let problems = 0;

function edit(file, label, oldText, newText) {
  if (!existsSync(file)) return console.log("skip (no file)    " + label);
  const text = readFileSync(file, "utf8");
  if (text.includes(newText)) return console.log("already done      " + label);
  if (!text.includes(oldText)) { problems++; return console.log("NOT FOUND         " + label + "  in " + file); }
  writeFileSync(file, text.split(oldText).join(newText));
  console.log("changed           " + label);
}

const pixelIcon = `
// Original pixel icons on a 24x24 grid: [x, y, width, height, color]
const K = "#1d1b2e", W = "#fff8e7", G = "#9aa3b8", C = "#4ee1d6", T = "#138f94",
  Y = "#ffd35a", O = "#e8893a", P = "#ff6f9c", U = "#7b5cd6", N = "#2b2a45";

const art = {
  welcome: [[2,3,20,16,K],[3,4,18,14,G],[4,7,16,10,N],[5,5,2,1,P],[8,5,2,1,Y],[11,5,2,1,C],[6,9,2,2,C],[8,11,2,2,C],[6,13,2,2,C],[12,14,6,2,W],[7,19,10,2,K],[5,21,14,2,K],[6,21,12,1,G]],
  projects: [[2,4,9,4,K],[3,5,7,3,O],[2,7,20,14,K],[3,8,18,12,Y],[3,18,18,2,O],[4,9,16,1,W]],
  about: [[4,1,13,22,K],[5,2,11,20,W],[16,6,4,17,K],[16,7,3,15,W],[7,5,7,2,P],[7,9,10,1,G],[7,12,10,1,G],[7,15,10,1,G],[7,18,6,1,G]],
  stack: [[7,1,2,22,K],[11,1,2,22,K],[15,1,2,22,K],[1,7,22,2,K],[1,11,22,2,K],[1,15,22,2,K],[4,4,16,16,K],[5,5,14,14,T],[5,5,14,2,C],[8,8,8,8,K],[9,9,6,6,Y],[10,10,2,2,W]],
  journal: [[3,2,18,20,K],[4,3,16,18,U],[6,3,2,18,N],[10,6,8,5,W],[11,8,6,1,G],[15,2,3,12,P],[5,19,15,2,W]],
  mail: [[1,4,22,16,K],[2,5,20,14,W],[2,5,3,2,C],[5,7,3,2,C],[8,9,3,2,C],[11,11,2,2,C],[13,9,3,2,C],[16,7,3,2,C],[19,5,3,2,C],[10,11,4,3,P],[2,17,20,2,G]],
  arcade: [[5,6,14,2,K],[3,8,18,8,K],[2,11,20,10,K],[5,7,14,2,U],[4,9,16,7,U],[3,12,5,8,U],[16,12,5,8,U],[6,10,2,6,W],[4,12,6,2,W],[16,10,2,2,Y],[14,12,2,2,C],[18,12,2,2,P],[16,14,2,2,W]],
};

export default function PixelIcon({ id, fallback }) {
  if (fallback && !art[id]) return fallback;
  return (
    <svg className="pixel-icon" width="38" height="38" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      {(art[id] || art.projects).map(([x, y, width, height, fill], i) => (
        <rect key={i} x={x} y={y} width={width} height={height} fill={fill} />
      ))}
    </svg>
  );
}
`;
writeFileSync(os + "PixelIcon.js", pixelIcon);
console.log("written           pixel icon file");

// Home and dock icons
const desktop = os + "OsDesktop.js";
edit(desktop, "icon import", 'import OsWindow from "./OsWindow";', 'import OsWindow from "./OsWindow"; import PixelIcon from "./PixelIcon";');
const swap = (icon) => "<PixelIcon id={desktopIcons.find((d) => d.icon === Icon)?.id} fallback={" + icon + "} />";
for (const [label, icon] of [
  ["home icons", "<Icon size={20} strokeWidth={1.75} />"],
  ["home icons (new design)", "<Icon size={Math.round(size * 0.52)} strokeWidth={2.4} />"],
  ["small icons (new design)", "<Icon size={20} strokeWidth={2.2} />"],
  ["dock icons", "<Icon size={17} />"],
]) {
  // Only one home/dock design exists in a given version, so a missing one is fine.
  if (existsSync(desktop) && readFileSync(desktop, "utf8").includes(icon)) edit(desktop, label, icon, swap(icon));
}

// Taskbar icons
const taskbar = os + "OsTaskbarIcons.js";
if (existsSync(taskbar)) {
  let t = readFileSync(taskbar, "utf8");
  if (t.includes("LineIconBadge")) console.log("already done      taskbar icons");
  else if (!t.includes("export function AppIconBadge({")) { problems++; console.log("NOT FOUND         taskbar icons"); }
  else {
    t = t.replace("export function AppIconBadge({", "function LineIconBadge({");
    t = t.replace(/(['"]use client['"];)/, "$1\nimport PixelIcon from './PixelIcon';");
    t += `
const PIXEL_IDS = { about: 'about', projects: 'projects', terminal: 'welcome', blog: 'journal', contact: 'mail', game: 'arcade' };

export function AppIconBadge(props) {
  const { iconKey, size = 36, active = false, running = false, accent = '#38bdf8' } = props;
  const id = PIXEL_IDS[iconKey];
  if (!id) return <LineIconBadge {...props} />;
  return (
    <span className={\`os-app-icon \${active ? 'is-active' : ''} \${running ? 'is-running' : ''}\`} style={{ width: size, height: size, '--app-accent': accent }} aria-hidden="true">
      <PixelIcon id={id} />
    </span>
  );
}
`;
    writeFileSync(taskbar, t);
    console.log("changed           taskbar icons");
  }
}

// Screensaver on phones
const arcade = os + "ArcadeEffects.js";
edit(arcade, "screensaver delay", "const MOBILE_IDLE_MS = 29000;", "const MOBILE_IDLE_MS = 90000;");
edit(arcade, "screensaver on lost focus", "const blur = () => { blurTimer = window.setTimeout(onStart, 5000); };", 'const blur = () => { if (!window.matchMedia("(pointer: coarse)").matches) blurTimer = window.setTimeout(onStart, 5000); };');

// Project list layout
edit(os + "OsApps.js", "project number wrapping", "opacity: active ? 0.85 : 0.45,", 'opacity: active ? 0.85 : 0.45, flexShrink: 0, whiteSpace: "nowrap",');
edit(css, "tablet project layout", ".finder-layout { grid-template-columns: minmax(0, 1fr) !important; }", ".finder-layout { grid-template-columns: minmax(0, 1fr) !important; align-content: start; }");
edit(css, "tablet project list", ".finder-sidebar { scrollbar-width: thin; }", ".finder-sidebar { scrollbar-width: thin; align-items: center !important; } .finder-sidebar > div { flex: 0 0 auto; white-space: nowrap; }");

// Icon styling
let style = readFileSync(css, "utf8");
if (!style.includes("/* Pixel icons on desktop")) style += `
/* Pixel icons on desktop and phone shortcuts */
.portfolio-shortcuts.portfolio-shortcuts button > div { background: transparent !important; border: 0 !important; box-shadow: none !important; }
.portfolio-shortcuts .pixel-icon { width: 40px; height: 40px; flex: none; filter: drop-shadow(2px 2px 0 rgba(0,0,0,.45)); }
`;
if (!style.includes("/* Pixel icons in the dock")) style += `
/* Pixel icons in the dock */
.os-dock .pixel-icon { width: 28px; height: 28px; flex: none; }
`;
writeFileSync(css, style);
console.log("written           icon styles");

console.log(problems ? "\n" + problems + " item(s) NOT FOUND - send me this output." : "\nAll changes applied.");

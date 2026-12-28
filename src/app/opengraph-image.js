import { ImageResponse } from "next/og";
import { drawScene, drawMotion } from "../components/os/pixelScene.mjs";

export const alt = "Dhruv Shah’s interactive portfolio desktop";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const shortcuts = [
  ["Dhruv.sys", '<path d="m4 6 5 5-5 5m8 0h7"/>'],
  ["Projects", '<path d="M2 6h7l2 3h9v10H2z"/>'],
  ["README.txt", '<path d="M5 2h9l5 5v15H5zM13 2v6h6M8 12h8m-8 4h8"/>'],
  ["Stack.sys", '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3"/>'],
  ["Journal.app", '<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2zm0 0v16"/>'],
  ["Mail.app", '<rect x="2" y="5" width="20" height="15" rx="2"/><path d="m3 7 9 7 9-7"/>'],
  ["Arcade", '<path d="M7 6h10c3 0 5 5 5 10 0 3-2 4-4 2l-3-3H9l-3 3c-2 2-4 1-4-2 0-5 2-10 5-10zM7 9v5m-2-2h5m6-2h1m2 3h1"/>'],
];

function desktopImage() {
  let rectangles = "";
  const ctx = {
    fillStyle: "",
    fillRect(x, y, width, height) {
      rectangles += '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" fill="' + this.fillStyle + '"/>';
    },
  };
  drawScene(ctx, { lampOn: true, sleeping: false });
  drawMotion(ctx, 0, { lampOn: true, activity: "coding", hour: 12 });

  const icon = (path, x, y, scale = 1) =>
    '<g transform="translate(' + x + ' ' + y + ') scale(' + scale + ')" fill="none" stroke="#302e25" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + path + '</g>';
  const sidebar = shortcuts.map(([label, path], i) => {
    const y = 64 + i * 74;
    return '<g><rect x="25" y="' + (y + 3) + '" width="40" height="40" rx="6" fill="#28271f"/>'
      + '<rect x="22" y="' + y + '" width="40" height="40" rx="6" fill="#f5f2eb" stroke="#302e25" stroke-width="2"/>'
      + icon(path, 31, y + 9, .95)
      + '<rect x="8" y="' + (y + 45) + '" width="68" height="17" rx="3" fill="#f5f2eb"/>'
      + '<text x="42" y="' + (y + 57) + '" text-anchor="middle" font-size="10" fill="#29271f">' + label + '</text></g>';
  }).join("");
  const dock = shortcuts.map(([, path], i) => {
    const x = 445 + i * 44;
    return '<rect x="' + x + '" y="577" width="36" height="36" rx="6" fill="#ece8df" stroke="#474337"/>'
      + icon(path, x + 8, 585, .85);
  }).join("");

  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'
    + '<svg width="1200" height="630" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">' + rectangles + '</svg>'
    + '<g font-family="monospace"><rect width="1200" height="35" fill="#f5f2eb" fill-opacity=".96"/>'
    + '<path d="M0 34h1200" stroke="#353126" stroke-width="2"/>'
    + '<rect x="17" y="12" width="10" height="10" rx="2" fill="#0f766e"/>'
    + '<text x="35" y="22" fill="#28251e" font-size="13" font-weight="bold">Dhruv’s OS</text>'
    + '<text x="125" y="22" fill="#817c6d" font-size="11">v2.6</text>'
    + '<text x="167" y="22" fill="#656153" font-size="12">Work　 About　 Stack　 Journal　 Mail</text>'
    + '<rect x="1075" y="7" width="53" height="21" rx="4" fill="none" stroke="#565143"/>'
    + '<text x="1085" y="21" fill="#39362d" font-size="11">CRT</text>'
    + '<text x="1142" y="22" fill="#656153" font-size="11">12:00</text>'
    + sidebar
    + '<rect x="434" y="568" width="332" height="54" rx="10" fill="#f5f2eb" fill-opacity=".96" stroke="#353126" stroke-width="2"/>'
    + dock + '</g></svg>';
  return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#1c201b" }}>
      <img src={desktopImage()} width={1200} height={630} alt="" />
    </div>,
    size,
  );
}

export const WIDTH = 480;
export const HEIGHT = 270;

const GLYPHS = {
  W: ["101","101","101","111","101"], O: ["111","101","101","101","111"],
  R: ["110","101","110","101","101"], K: ["101","101","110","101","101"],
  B: ["110","101","110","101","110"], L: ["100","100","100","100","111"],
  G: ["111","100","101","101","111"], S: ["111","100","111","001","111"],
  T: ["111","010","010","010","010"], A: ["010","101","111","101","101"],
  C: ["111","100","100","100","111"],
};

function pixelText(rect, text, x, y, color) {
  for (const [i, letter] of [...text].entries()) {
    GLYPHS[letter]?.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx++) {
        if (row[dx] === "1") rect(x + i * 4 + dx, y + dy, 1, 1, color);
      }
    });
  }
}

export function getActivity(date, lampOn = true) {
  const hour = date.getHours();
  if (!lampOn || hour >= 23 || hour < 6) return "sleep";
  if (hour < 9) return "breakfast";
  if (hour < 12) return "coding";
  if (hour < 13) return "eating";
  if (hour < 16) return "coding";
  if (hour < 17) return "chatting";
  if (hour < 19) return "gaming";
  if (hour < 20) return "drinking";
  return "coding";
}

export function drawScene(ctx, { lampOn = true, sleeping = false } = {}) {
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  // Dark wooden studio and floor.
  rect(0, 0, 480, 270, "#1c201b");
  for (let x = 0; x < 480; x += 20) {
    rect(x, 0, 1, 210, "#252920");
    rect(x + 2, 0, 1, 210, "#20251d");
  }
  for (let y = 20; y < 210; y += 20) rect(0, y, 480, 1, "#292c22");
  rect(0, 208, 480, 62, "#28231d");
  rect(0, 208, 480, 4, "#4a3829");
  for (let x = 0; x < 480; x += 40) rect(x, 214, 1, 56, "#352b22");
  for (let y = 228; y < 270; y += 18) rect(0, y, 480, 1, "#342a22");

  // Night window with slatted blinds behind the monitors.
  rect(151, 8, 177, 105, "#372b20");
  rect(156, 12, 167, 96, "#101b22");
  rect(160, 16, 159, 88, "#17232a");
  rect(235, 13, 5, 94, "#403124");
  for (let y = 16; y < 92; y += 6) {
    rect(158, y, 163, 3, "#594936");
    rect(158, y, 163, 1, "#77664b");
  }
  rect(178, 14, 2, 87, "#392f23");
  rect(296, 14, 2, 87, "#392f23");
  rect(150, 108, 179, 5, "#5d432d");
  rect(150, 108, 179, 1, "#806041");

  // Shelving, old books and equipment on both sides.
  const books = ["#67543a", "#465245", "#674236", "#3a4d4a", "#7b6541", "#504a3a"];
  for (const left of [7, 350]) {
    rect(left, 10, 123, 122, "#34291e");
    rect(left + 4, 14, 115, 112, "#211e18");
    for (let row = 0; row < 3; row++) {
      const base = 47 + row * 37;
      // Reserved slots keep books clear of the objects on each shelf.
      const reserved = left === 7
        ? [[[12, 45]], [[49, 82]], [[105, 128]]][row]
        : [[], [[353, 388]], [[409, 451]]][row];
      const start = left + 5, end = left + 118;
      const spans = [];
      let cursor = start;
      for (const [from, to] of reserved) {
        if (from > cursor) spans.push([cursor, from]);
        cursor = Math.max(cursor, to);
      }
      if (cursor < end) spans.push([cursor, end]);
      for (const [from, to] of spans) {
        let x = from, i = 0;
        while (x + 7 <= to) {
          const w = Math.min(7 + (i * 3 + row * 2) % 5, to - x - 1);
          const h = 20 + (i * 7 + row * 3) % 10;
          rect(x, base - h, w, h, books[(i + row * 2) % books.length]);
          rect(x, base - h, 2, h, "#353127");
          rect(x + 2, base - h + 4, w - 3, 1, "#8a7855");
          x += w + 1;
          i++;
        }
      }
      rect(left + 4, base, 115, 4, "#59412c");
      rect(left + 4, base, 115, 1, "#75563a");
    }
    rect(left, 10, 4, 122, "#503823");
    rect(left + 119, 10, 4, 122, "#503823");
  }
  // A small scrambled Rubik's cube on the left shelf.
  rect(109, 108, 14, 13, "#262923");
  const cube = ["#b65b42", "#739461", "#c3a252", "#527c91", "#d1c2a1", "#b4703f"];
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
    rect(110 + x * 4, 109 + y * 4, 3, 3, cube[(x + y * 2) % cube.length]);
  }
  // A miniature CRT terminal and a stack of floppy disks on the left.
  rect(13, 24, 29, 21, "#65563d");
  rect(16, 26, 23, 15, "#303b30");
  rect(18, 28, 19, 11, "#263a32");
  rect(20, 30, 3, 2, "#8aa17a");
  rect(24, 34, 8, 1, "#8aa17a");
  rect(20, 45, 15, 2, "#494534");
  rect(52, 81, 27, 3, "#6c7164");
  rect(54, 78, 25, 3, "#53675f");
  rect(51, 75, 26, 3, "#7b6750");
  rect(56, 75, 12, 1, "#b4a585");
  // A small server rack and a spare keyboard on the right shelf.
  rect(355, 56, 29, 28, "#46483a");
  rect(358, 58, 23, 24, "#292f28");
  for (let y = 60; y < 79; y += 5) {
    rect(360, y, 19, 3, "#51594a");
    rect(361, y + 1, 3, 1, "#9aa96a");
    rect(367, y + 1, 8, 1, "#343c31");
  }
  rect(413, 116, 34, 5, "#565748");
  for (let x = 415; x < 445; x += 4) rect(x, 116, 3, 2, "#8c846b");

  // Desk lamp and warm pool of light.
  for (let i = 0; lampOn && i < 8; i++) {
    rect(145 - i, 140 + i * 3, 10 + i * 2, 3, ["#50412a","#4a3c28","#443825","#3e3423","#382f21","#322b20","#2d281e","#2a251c"][i]);
  }
  rect(146, 140, 3, 26, "#9a8253");
  rect(140, 166, 15, 3, "#5e5138");
  rect(141, 124, 13, 4, "#a78b51");
  rect(139, 128, 17, 5, "#c4a665");
  rect(137, 133, 21, 7, "#d3b773");
  rect(137, 139, 21, 2, "#9e814c");

  // Desk, drawers and computers.
  rect(72, 169, 335, 7, "#795438");
  rect(72, 169, 335, 2, "#96704a");
  rect(76, 176, 327, 12, "#493326");
  for (const x of [80, 138, 304, 354]) {
    rect(x, 188, 44, 32, "#3b2c22");
    rect(x + 2, 190, 40, 12, "#58412e");
    rect(x + 2, 204, 40, 13, "#503a2a");
    rect(x + 17, 195, 10, 2, "#8a704e");
    rect(x + 17, 209, 10, 2, "#8a704e");
  }
  rect(75, 187, 6, 47, "#3e2d22");
  rect(398, 187, 6, 47, "#3e2d22");
  rect(86, 147, 21, 22, "#373c34");
  rect(89, 150, 15, 3, "#656650");
  rect(89, 156, 12, 2, "#656650");
  rect(94, 163, 3, 2, "#8b9b5b");

  // Paired CRT-style screens and their stands.
  for (const x of [160, 243]) {
    rect(x + 26, 155, 18, 11, "#525340");
    rect(x + 17, 165, 36, 4, "#6b654a");
    rect(x, 110, 76, 49, "#454536");
    rect(x + 2, 111, 72, 45, "#747058");
    rect(x + 5, 114, 66, 36, "#30392f");
    rect(x + 7, 116, 62, 32, "#b6b99d");
    rect(x + 8, 117, 60, 30, "#a5ad95");
    rect(x + 5, 152, 22, 1, "#424638");
    rect(x + 65, 151, 4, 3, "#a1a66b");
  }
  for (let i = 0; i < 5; i++) {
    rect(173, 121 + i * 5, 12 + (i * 11) % 37, 2, "#526457");
    rect(177, 123 + i * 5, 8 + (i * 7) % 24, 1, "#75836e");
  }
  rect(183, 166, 56, 3, "#333d36");
  for (let x = 186; x < 235; x += 4) rect(x, 166, 2, 1, "#747b60");
  // Rubber duck on the right side of the desk.
  rect(304, 163, 11, 5, "#d7ad42");
  rect(304, 159, 5, 5, "#e5c05a");
  rect(301, 162, 3, 2, "#bf7436");
  rect(305, 160, 1, 1, "#313329");

  // Developer seen directly from behind.
  if (sleeping) {
    rect(209, 159, 37, 24, "#393b30");
    rect(212, 158, 30, 20, "#484838");
    rect(207, 162, 9, 12, "#454635");
    rect(239, 161, 10, 12, "#454635");
    rect(215, 163, 32, 4, "#605b43");
    rect(220, 156, 26, 5, "#51503c");
    rect(224, 150, 19, 11, "#29251e");
    rect(227, 148, 14, 4, "#403528");
    rect(216, 163, 13, 4, "#8e6b4b");
    rect(239, 164, 10, 3, "#a78058");
  } else {
  rect(216, 133, 23, 18, "#29251e");
  rect(218, 130, 18, 5, "#342c22");
  rect(221, 128, 12, 3, "#403528");
  rect(216, 146, 23, 5, "#24231d");
  // Headphone band and ear cups, visible from behind.
  rect(217, 130, 20, 2, "#56665a");
  rect(215, 135, 3, 9, "#738172");
  rect(237, 135, 3, 9, "#738172");
  rect(215, 138, 2, 5, "#a5894e");
  rect(238, 138, 2, 5, "#a5894e");
  rect(222, 151, 12, 6, "#79573d");
  rect(212, 156, 31, 6, "#454335");
  rect(207, 161, 41, 24, "#393b30");
  rect(210, 161, 35, 19, "#484838");
  rect(215, 156, 26, 7, "#51503c");
  rect(217, 157, 22, 2, "#605b43");
  rect(204, 163, 7, 12, "#454635");
  rect(243, 163, 7, 12, "#454635");
  rect(200, 164, 7, 4, "#8e6b4b");
  rect(249, 164, 7, 4, "#8e6b4b");
  }
  // Chair back, frame and feet in front of the developer.
  rect(207, 178, 41, 5, "#38352a");
  rect(210, 182, 35, 28, "#36382e");
  rect(213, 184, 29, 23, "#494b3a");
  rect(216, 186, 23, 2, "#5a5943");
  rect(209, 209, 37, 5, "#524735");
  rect(212, 213, 4, 23, "#403b2e");
  rect(239, 213, 4, 23, "#403b2e");
  rect(207, 234, 13, 3, "#342f25");
  rect(235, 234, 13, 3, "#342f25");
}

export function drawMotion(ctx, time, { lampOn = true, plantSway = 0, activity = "coding", hour } = {}) {
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  // The sky is visible between the blinds and below the lower slat.
  const skyHour = hour ?? 12;
  const daylight = skyHour >= 6 && skyHour < 18;
  const dusk = skyHour === 6 || skyHour === 7 || skyHour === 17 || skyHour === 18;
  const sky = dusk ? "#735b59" : daylight ? "#668997" : "#17273b";
  const visibleX = (x) => x >= 160 && x < 319 && !(x >= 178 && x < 180) &&
    !(x >= 235 && x < 240) && !(x >= 296 && x < 298);
  const visibleY = (y) => y >= 92 && y < 104 || y >= 19 && y < 92 && (y - 16) % 6 >= 3;
  for (const [left, right] of [[160,178],[180,235],[240,296],[298,319]]) {
    for (let y = 19; y < 92; y += 6) rect(left, y, right - left, Math.min(3, 92 - y), sky);
    rect(left, 92, right - left, 12, sky);
  }
  const sunX = daylight || dusk ? 188 + Math.round((Math.max(6, Math.min(18, skyHour)) - 6) * 8) : 273;
  const sunY = daylight ? 91 - Math.round(Math.sin((skyHour - 6) / 12 * Math.PI) * 10) : 94;
  for (let dy = -7; dy <= 7; dy++) for (let dx = -7; dx <= 7; dx++) {
    const x = sunX + dx, y = sunY + dy;
    if (dx * dx + dy * dy <= 49 && visibleX(x) && visibleY(y)) {
      rect(x, y, 1, 1, daylight || dusk ? "#e0bf80" : "#b8c4c5");
    }
  }
  if (!daylight && !dusk) {
    for (let i = 0; i < 26; i++) {
      const x = 161 + (i * 37 + 9) % 155, y = 20 + (i * 17 + 5) % 81;
      if (visibleX(x) && visibleY(y)) rect(x, y, 1, 1, Math.sin(time + i) > 0 ? "#c3ced1" : "#71869b");
    }
  }
  if (!lampOn) {
    rect(141, 124, 13, 4, "#574c35");
    rect(139, 128, 17, 5, "#62543a");
    rect(137, 133, 21, 8, "#6b5a3b");
  }
  // Potted plants sit on the desk. Only their leaves move.
  for (const [x, size] of [[90, 1], [326, 1.2]]) {
    const sway = Math.round(plantSway * size);
    rect(x - 7, 159, 14, 3, "#80583b");
    rect(x - 6, 162, 12, 7, "#69472f");
    rect(x - 4, 168, 8, 1, "#553923");
    rect(x, 145, 2, 15, "#526842");
    rect(x - 7 + sway, 148, 8, 4, "#52764d");
    rect(x - 9 + sway, 146, 5, 3, "#719361");
    rect(x + 1 + sway, 145, 7, 4, "#638956");
    rect(x + 5 + sway, 143, 5, 3, "#83a16c");
    rect(x - 3 + sway, 140, 5, 7, "#779660");
  }
  if (activity === "gaming") {
    rect(171, 118, 37, 28, "#263c36");
    const colors = ["#a96e4e", "#71936b", "#668a9c", "#bc9e53"];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 8; x++) {
      if ((x * 3 + y * 5) % 7 !== 0) rect(173 + x * 4, 142 - y * 4, 3, 3, colors[(x + y) % 4]);
    }
    const fall = Math.floor(time * 2) % 5;
    const x = 181 + (Math.floor(time / 3) % 4) * 4;
    for (const [dx, dy] of [[0,0],[1,0],[2,0],[1,1]]) rect(x + dx * 4, 119 + fall * 3 + dy * 3, 3, 3, "#c0a15a");
  } else if (activity === "eating" || activity === "breakfast") {
    rect(257, 165, 20, 3, "#aaa28a");
    rect(261, 161, 12, 3, "#bd8952");
    rect(261, 164, 12, 1, "#71834a");
    if (Math.floor(time * 2) % 2) rect(249, 159, 7, 4, "#b28a64");
  } else if (activity === "chatting") {
    const tap = Math.floor(time * 4) % 2;
    rect(242, 157, 7, 4, "#454635");
    rect(247, 152, 4, 7, "#8e6b4b");
    rect(249, 144, 8, 13, "#26332f");
    rect(250, 145, 6, 10, "#82a39a");
    rect(251, 147, 4, 1, "#d0d7b3");
    rect(251, 149, 3, 1, "#526d64");
    rect(250 + tap * 3, 153, 2, 3, "#bc916c");
    rect(173, 119, 35, 26, "#536c60");
    rect(176, 122, 18, 4, "#a9b99a");
    rect(186, 128, 18, 4, "#779b87");
    rect(176, 135, 9 + tap * 3, 3, "#a9b99a");
  } else if (activity === "drinking") {
    // Raise the can, pause for a sip, and lower it to the desk.
    const phase = (time % 4) / 4;
    const lift = Math.round(12 * (phase < .3 ? phase / .3 : phase < .65 ? 1 : (1 - phase) / .35));
    const canX = 251 - Math.round(lift * .45);
    const canY = 155 - lift;
    rect(242, 158, 8, 4, "#454635");
    rect(canX - 2, canY + 6, 5, 5, "#ad805e");
    rect(canX, canY, 7, 11, "#a84939");
    rect(canX + 1, canY + 1, 2, 8, "#c5644b");
    rect(canX, canY - 1, 7, 2, "#b7ae97");
    rect(canX + 2, canY + 3, 3, 2, "#e7ceb0");
    rect(canX + 4, canY + 6, 2, 2, "#e7ceb0");
  }
  // Workspace shortcuts and a live activity graph on the second monitor.
  rect(251, 118, 58, 1, "#72816c");
  for (const [label, y] of [["WORK", 122], ["BLOG", 130], ["STACK", 138]]) {
    rect(251, y - 1, 24, 7, "#738773");
    pixelText(rect, label, 253, y, "#d4dfbf");
  }
  pixelText(rect, "LOG", 282, 122, "#506b55");
  rect(282, 141, 27, 1, "#667c67");
  for (let i = 0; i < 13; i++) {
    const h = 2 + Math.round((Math.sin(time * 1.5 + i * .8) + 1) * 3);
    rect(283 + i * 2, 140 - h, 1, h, "#557b63");
  }
  // Cursor and typing.
  if (activity === "sleep") {
    for (let i = 0; i < 3; i++) {
      const phase = (time * 0.32 + i / 3) % 1;
      const x = 248 + Math.floor(phase * 12), y = 148 - Math.floor(phase * 20);
      rect(x, y, 3, 1, "#aeb99b");
      rect(x + 1, y + 1, 1, 1, "#aeb99b");
      rect(x, y + 2, 3, 1, "#aeb99b");
    }
  } else {
    if (Math.floor(time * 2) % 2 === 0) rect(211, 141, 3, 2, "#d1d3ae");
    const hand = Math.floor(time * 5) % 2;
    rect(201, 164 + hand, 5, 2, "#a78058");
    rect(250, 165 - hand, 5, 2, "#a78058");
  }
  if (Math.sin(time * .8) > 0) rect(162, 97, 2, 2, "#819478");
  // Warm daylight and cool evening tint, kept subtle for readability.
  if (hour !== undefined) {
    if (hour >= 6 && hour < 18) rect(0, 0, WIDTH, HEIGHT, "rgba(245, 209, 143, 0.06)");
    else rect(0, 0, WIDTH, HEIGHT, "rgba(13, 22, 39, 0.16)");
  }
}

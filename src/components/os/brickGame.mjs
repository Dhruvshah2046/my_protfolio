export const BOARD_W = 480;
export const BOARD_H = 320;
const PADDLE_W = 84;
const BALL_R = 5;

export function createGame() {
  const bricks = [];
  for (let row = 0; row < 5; row++) for (let col = 0; col < 9; col++) {
    bricks.push({ x: 12 + col * 51, y: 20 + row * 17, w: 46, h: 12, row, alive: true });
  }
  return { bricks, paddle: (BOARD_W - PADDLE_W) / 2, x: BOARD_W / 2, y: 270,
    vx: 100, vy: -190, lives: 3, score: 0, status: "ready", keys: {} };
}

function serve(game) {
  game.x = game.paddle + PADDLE_W / 2;
  game.y = 277;
  game.vx = 100;
  game.vy = -190;
}

export function movePaddle(game, x) {
  game.paddle = Math.max(0, Math.min(BOARD_W - PADDLE_W, x - PADDLE_W / 2));
  if (game.status === "ready") serve(game);
}

export function stepGame(game, seconds) {
  if (game.status !== "playing") return;
  const steps = Math.max(1, Math.ceil(seconds / .008));
  const dt = seconds / steps;
  for (let i = 0; i < steps && game.status === "playing"; i++) {
    const dir = Number(!!game.keys.ArrowRight || !!game.keys.d) - Number(!!game.keys.ArrowLeft || !!game.keys.a);
    if (dir) movePaddle(game, game.paddle + PADDLE_W / 2 + dir * 330 * dt);
    const oldX = game.x, oldY = game.y;
    game.x += game.vx * dt;
    game.y += game.vy * dt;
    if (game.x < BALL_R || game.x > BOARD_W - BALL_R) {
      game.x = Math.max(BALL_R, Math.min(BOARD_W - BALL_R, game.x));
      game.vx *= -1;
    }
    if (game.y < BALL_R) { game.y = BALL_R; game.vy = Math.abs(game.vy); }
    if (game.vy > 0 && oldY + BALL_R <= 292 && game.y + BALL_R >= 292 &&
      game.x >= game.paddle - BALL_R && game.x <= game.paddle + PADDLE_W + BALL_R) {
      const offset = Math.max(-1, Math.min(1, (game.x - game.paddle - PADDLE_W / 2) / (PADDLE_W / 2)));
      const speed = Math.min(330, Math.hypot(game.vx, game.vy) + 3);
      game.vx = speed * Math.sin(offset * 1.05);
      game.vy = -speed * Math.cos(offset * 1.05);
      game.y = 292 - BALL_R;
    }
    for (const brick of game.bricks) {
      if (!brick.alive) continue;
      const nearestX = Math.max(brick.x, Math.min(game.x, brick.x + brick.w));
      const nearestY = Math.max(brick.y, Math.min(game.y, brick.y + brick.h));
      if ((game.x - nearestX) ** 2 + (game.y - nearestY) ** 2 > BALL_R ** 2) continue;
      brick.alive = false;
      game.score += 10;
      if (oldX + BALL_R <= brick.x || oldX - BALL_R >= brick.x + brick.w) game.vx *= -1;
      else game.vy *= -1;
      if (!game.bricks.some(b => b.alive)) game.status = "won";
      break;
    }
    if (game.y > BOARD_H + BALL_R) {
      game.lives--;
      if (!game.lives) game.status = "lost";
      else { serve(game); game.status = "ready"; }
    }
  }
}

export function drawGame(ctx, game) {
  ctx.fillStyle = "#191f19"; ctx.fillRect(0, 0, BOARD_W, BOARD_H);
  ctx.fillStyle = "#252e23";
  for (let x = 0; x < BOARD_W; x += 20) ctx.fillRect(x, 0, 1, BOARD_H);
  for (let y = 0; y < BOARD_H; y += 20) ctx.fillRect(0, y, BOARD_W, 1);
  const colors = ["#bc805d", "#bd9a60", "#a3ab6b", "#739b81", "#738e9b"];
  for (const b of game.bricks) if (b.alive) {
    ctx.fillStyle = colors[b.row]; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#ffffff35"; ctx.fillRect(b.x, b.y, b.w, 2);
    ctx.fillStyle = "#00000035"; ctx.fillRect(b.x, b.y + b.h - 2, b.w, 2);
  }
  ctx.fillStyle = "#9fb18a"; ctx.fillRect(Math.round(game.paddle), 292, PADDLE_W, 9);
  ctx.fillStyle = "#d6c49b"; ctx.fillRect(Math.round(game.paddle), 292, PADDLE_W, 2);
  ctx.fillStyle = "#f1db9d";
  ctx.beginPath(); ctx.arc(game.x, game.y, BALL_R, 0, Math.PI * 2); ctx.fill();
}

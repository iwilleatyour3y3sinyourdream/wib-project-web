const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.querySelector("#game-score");
const restart = document.querySelector("#game-restart");
const keys = new Set();
let player, star, score, running, frame;
function reset() { player = { x: 300, y: 320, w: 60, h: 14, speed: 6 }; star = { x: 100, y: 0, size: 12, speed: 3 }; score = 0; running = true; scoreEl.textContent = score; cancelAnimationFrame(frame); loop(); }
function draw() { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = "#35d0ba"; ctx.fillRect(player.x, player.y, player.w, player.h); ctx.fillStyle = "#ffd447"; ctx.beginPath(); ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2); ctx.fill(); }
function loop() { if (!running) return; if (keys.has("ArrowLeft") || keys.has("a")) player.x -= player.speed; if (keys.has("ArrowRight") || keys.has("d")) player.x += player.speed; player.x = Math.max(0, Math.min(canvas.width - player.w, player.x)); star.y += star.speed; if (star.y > canvas.height) { star.x = 20 + Math.random() * (canvas.width - 40); star.y = 0; } if (star.y + star.size >= player.y && star.x >= player.x && star.x <= player.x + player.w) { score += 1; scoreEl.textContent = score; star.x = 20 + Math.random() * (canvas.width - 40); star.y = 0; } draw(); frame = requestAnimationFrame(loop); }
window.addEventListener("keydown", (event) => { if (["ArrowLeft", "ArrowRight", "a", "d"].includes(event.key)) { event.preventDefault(); keys.add(event.key); } });
window.addEventListener("keyup", (event) => keys.delete(event.key));
restart.addEventListener("click", reset); reset();

const canvas = document.querySelector("#paint-canvas");
const ctx = canvas.getContext("2d");
const color = document.querySelector("#paint-color");
const size = document.querySelector("#paint-size");
const undo = document.querySelector("#paint-undo");
const clear = document.querySelector("#paint-clear");
const download = document.querySelector("#paint-download");
const history = [];
let drawing = false;

function snapshot() { history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); if (history.length > 20) history.shift(); }
function point(event) { const rect = canvas.getBoundingClientRect(); return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height }; }
ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
canvas.addEventListener("pointerdown", (event) => { snapshot(); drawing = true; canvas.setPointerCapture(event.pointerId); const p = point(event); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
canvas.addEventListener("pointermove", (event) => { if (!drawing) return; const p = point(event); ctx.strokeStyle = color.value; ctx.lineWidth = Number(size.value); ctx.lineCap = "round"; ctx.lineTo(p.x, p.y); ctx.stroke(); });
canvas.addEventListener("pointerup", () => { drawing = false; });
undo.addEventListener("click", () => { const previous = history.pop(); if (previous) ctx.putImageData(previous, 0, 0); });
clear.addEventListener("click", () => { snapshot(); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); });
download.addEventListener("click", () => { const link = document.createElement("a"); link.download = "wib-paint.png"; link.href = canvas.toDataURL("image/png"); link.click(); });

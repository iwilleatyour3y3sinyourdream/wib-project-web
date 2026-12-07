'use client';

import { useEffect, useRef, useState } from 'react';
import { exportCanvasAsPng } from '../../lib/paint/export-image';

export function PaintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [history, setHistory] = useState<ImageData[]>([]);
  const drawing = useRef(false);
  useEffect(() => { const canvas = canvasRef.current; if (!canvas) return; canvas.width = 800; canvas.height = 500; const context = canvas.getContext('2d'); if (context) { context.fillStyle = '#fff4d6'; context.fillRect(0, 0, canvas.width, canvas.height); } }, []);
  function point(event: React.PointerEvent<HTMLCanvasElement>) { const canvas = canvasRef.current; if (!canvas) return null; const rect = canvas.getBoundingClientRect(); return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height }; }
  function begin(event: React.PointerEvent<HTMLCanvasElement>) { const canvas = canvasRef.current; const context = canvas?.getContext('2d'); if (!canvas || !context) return; setHistory((items) => [...items.slice(-10), context.getImageData(0, 0, canvas.width, canvas.height)]); drawing.current = true; const p = point(event); if (p) { context.beginPath(); context.moveTo(p.x, p.y); } }
  function draw(event: React.PointerEvent<HTMLCanvasElement>) { if (!drawing.current) return; const context = canvasRef.current?.getContext('2d'); const p = point(event); if (!context || !p) return; context.lineWidth = 6; context.lineCap = 'round'; context.strokeStyle = '#ff7468'; context.lineTo(p.x, p.y); context.stroke(); }
  function end() { drawing.current = false; }
  function undo() { const canvas = canvasRef.current; const context = canvas?.getContext('2d'); const previous = history.at(-1); if (!canvas || !context || !previous) return; context.putImageData(previous, 0, 0); setHistory((items) => items.slice(0, -1)); }
  function clear() { const canvas = canvasRef.current; const context = canvas?.getContext('2d'); if (!canvas || !context) return; setHistory((items) => [...items.slice(-10), context.getImageData(0, 0, canvas.width, canvas.height)]); context.fillStyle = '#fff4d6'; context.fillRect(0, 0, canvas.width, canvas.height); }
  function capture(event: React.PointerEvent<HTMLCanvasElement>) { event.currentTarget.setPointerCapture(event.pointerId); begin(event); }
  function release(event: React.PointerEvent<HTMLCanvasElement>) { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); end(); }
  return <div className="paint-tool"><canvas ref={canvasRef} aria-label="Papan coratcoret WIB" onPointerDown={capture} onPointerMove={draw} onPointerUp={release} onPointerCancel={release} /><div><button type="button" onClick={undo}>Undo</button><button type="button" onClick={clear}>Bersihkan</button><button type="button" onClick={() => canvasRef.current && exportCanvasAsPng(canvasRef.current)}>Download PNG</button></div><p>Coretan ini sementara selama halaman terbuka. Download PNG untuk menyimpannya.</p></div>;
}

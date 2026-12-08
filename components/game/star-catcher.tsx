'use client';

import { useEffect, useRef, useState } from 'react';
import { saveLocalScore, readLocalScores } from '../../lib/game/local-score';
import { GameBgm } from './game-bgm';

export function StarCatcher() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frame = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const game = useRef({ x: 380, starX: 380, starY: 40, speed: 3, last: 0 });
  const audioContext = useRef<AudioContext | null>(null);
  function playTone(startFrequency: number, endFrequency: number, duration: number, volume: number) { const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (!AudioContextClass) return; const context = audioContext.current || new AudioContextClass(); audioContext.current = context; const oscillator = context.createOscillator(); const gain = context.createGain(); oscillator.type = 'square'; oscillator.frequency.setValueAtTime(startFrequency, context.currentTime); oscillator.frequency.exponentialRampToValueAtTime(endFrequency, context.currentTime + duration); gain.gain.setValueAtTime(volume, context.currentTime); gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + duration); oscillator.connect(gain).connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + duration); }
  function playCatchSound() { playTone(620, 1040, .14, .2); }
  function playLoseSound() { playTone(240, 75, .38, .24); }

  function start() {
    setScore(0);
    setBest(Math.max(0, ...readLocalScores()));
    setGameOver(false);
    game.current = { x: 380, starX: 80 + Math.random() * 640, starY: 30, speed: 3, last: 0 };
    setPlaying(true);
  }

  useEffect(() => {
    if (!playing) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    canvas.width = 800;
    canvas.height = 420;

    const endGame = () => {
      const finalScore = score;
      saveLocalScore(finalScore);
      setBest(Math.max(finalScore, ...readLocalScores()));
      setGameOver(true);
      setPlaying(false);
    };

    const tick = (time: number) => {
      const state = game.current;
      const delta = Math.min(32, time - (state.last || time));
      state.last = time;
      state.starY += state.speed * (delta / 16);
      if (state.starY > 380) {
        if (Math.abs(state.starX - state.x) < 80) {
          playCatchSound();
          setScore((value) => value + 1);
          state.starX = 40 + Math.random() * 720;
          state.starY = 30;
          state.speed = Math.min(9, state.speed + .2);
        } else {
          playLoseSound();
          endGame();
          return;
        }
      }
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#102c64';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = 'rgba(9, 18, 64, .42)';
      for (let y = 0; y < canvas.height; y += 6) context.fillRect(0, y, canvas.width, 2);
      context.fillStyle = '#fff';
      for (let index = 0; index < 28; index += 1) {
        const starX = (index * 97) % 790;
        const starY = (index * 53) % 350;
        context.fillRect(starX, starY, 2, 2);
      }
      context.fillStyle = '#ffe95b';
      context.fillRect(state.starX - 5, state.starY - 14, 10, 28);
      context.fillRect(state.starX - 14, state.starY - 5, 28, 10);
      context.fillStyle = '#ff6aa9';
      context.fillRect(state.x - 55, 375, 110, 12);
      context.fillStyle = '#ffd6ed';
      context.fillRect(state.x - 40, 387, 80, 8);
      context.fillStyle = '#fff';
      context.font = 'bold 14px monospace';
      context.fillText(`SCORE ${score.toString().padStart(3, '0')}`, 14, 24);
      context.fillText('CATCH THE STAR', 625, 24);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => { if (frame.current) cancelAnimationFrame(frame.current); };
  }, [playing, score]);

  function move(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    game.current.x = Math.max(60, Math.min(740, (event.clientX - rect.left) * canvas.width / rect.width));
  }

  return <section className="retro-panel game-board"><h2>Tangkap Bintang</h2><GameBgm playing={playing} /><p className="game-score">SCORE: {score}</p><div className="game-stage"><canvas ref={canvasRef} aria-label="Game tangkap bintang" onPointerMove={move} onPointerDown={move} />{gameOver && <div className="game-over-overlay" role="alert"><strong>GAME OVER</strong><span>Bintang terlewat.</span><button type="button" onClick={start}>Coba lagi</button></div>}{!playing && !gameOver && <button className="game-start" type="button" onClick={start}>Mulai</button>}</div>{playing && <button type="button" onClick={() => { saveLocalScore(score); setPlaying(false); }}>Selesai</button>}<p>Gerakkan penangkap mengikuti bintang.</p></section>;
}

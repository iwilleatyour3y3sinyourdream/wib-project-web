'use client';
import { useState } from 'react';
import { saveLocalScore, readLocalScores } from '../../lib/game/local-score';
export function StarCatcher() {
  const [playing, setPlaying] = useState(false); const [score, setScore] = useState(0); const [scores, setScores] = useState<number[]>([]);
  function start() { setPlaying(true); setScore(0); setScores(readLocalScores()); }
  function catchStar() { if (playing) setScore((value) => value + 1); }
  function finish() { saveLocalScore(score); setScores(readLocalScores()); setPlaying(false); }
  return <section className="retro-panel game-board"><h2>Tangkap Bintang</h2><p>Skor lokal: {score}</p>{playing ? <button type="button" onClick={catchStar}>★ Tangkap bintang</button> : <button type="button" onClick={start}>Mulai</button>} {playing && <button type="button" onClick={finish}>Ulangi</button>}<p>Skor hanya tersimpan di perangkat ini.</p>{scores.length > 0 && <p>Riwayat skor lokal tersedia.</p>}</section>;
}

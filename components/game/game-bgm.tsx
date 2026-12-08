'use client';

import { useEffect, useRef, useState } from 'react';

type Track = { id: 'happy' | 'rpg'; label: string; src: string };
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const tracks: Track[] = [
  { id: 'happy', label: 'Happy Adventure Loop', src: `${basePath}/audio/happy-adventure-loop.mp3` },
  { id: 'rpg', label: 'Melodic RPG Chiptune', src: `${basePath}/audio/rpg-chiptune-01.ogg` },
];

export function GameBgm({ playing }: { playing: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState(tracks[0]);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(.35);
  useEffect(() => { const element = audio.current; if (!element) return; element.volume = volume; element.muted = muted; if (playing) void element.play().catch(() => undefined); else element.pause(); }, [playing, track, muted, volume]);
  return <div className="game-bgm"><audio ref={audio} src={track.src} loop preload="metadata" /><label>Musik <select value={track.id} onChange={(event) => setTrack(tracks.find((item) => item.id === event.target.value) || tracks[0])}>{tracks.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><button type="button" onClick={() => setMuted((value) => !value)}>{muted ? 'Nyalakan musik' : 'Mute musik'}</button><label>Volume <input type="range" min="0" max="1" step=".05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></label></div>;
}

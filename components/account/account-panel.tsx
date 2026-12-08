'use client';

import { useState } from 'react';
import { apiClient } from '../../lib/api-client/client';

const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
import { RetroPanel } from '../retro-panel/retro-panel';

type Mode = 'signin' | 'signup' | 'recovery';
export function AccountPanel() {
  const [mode, setMode] = useState<Mode>('signin');
  const [message, setMessage] = useState('');
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (mode === 'recovery') { setMessage('Pemulihan akun belum tersedia melalui API lokal.'); return; }
    if (isStaticExport) { setMessage('Akun belum tersedia di versi publik. Jalankan API lokal untuk masuk atau membuat akun.'); return; }
    try { const input = { email: String(form.get('email')), password: String(form.get('password')) }; const result = await (mode === 'signin' ? apiClient.signIn(input) : apiClient.signUp(input)); if (result.session?.token) apiClient.setToken(result.session.token); setMessage(mode === 'signin' ? 'Berhasil masuk.' : 'Akun lokal berhasil dibuat.'); } catch (error) { setMessage(error instanceof Error ? error.message : 'Permintaan gagal.'); }
  }
  return <RetroPanel><div className="account-tabs">{([['signin', 'Masuk'], ['signup', 'Buat akun'], ['recovery', 'Pulihkan akun']] as const).map(([item, label]) => <button key={item} type="button" aria-pressed={mode === item} onClick={() => { setMode(item); setMessage(''); }}>{label}</button>)}</div>{mode === 'recovery' ? <p>Pemulihan akun belum tersedia di backend lokal.</p> : <form onSubmit={submit}><label htmlFor="email">Email</label><input id="email" name="email" type="email" required /><label htmlFor="password">Kata sandi</label><input id="password" name="password" type="password" required minLength={6} /><button type="submit">{mode === 'signin' ? 'Masuk' : 'Buat akun'}</button></form>}<p role="status">{message}</p></RetroPanel>;
}

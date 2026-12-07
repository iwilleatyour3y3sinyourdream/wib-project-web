const KEY = 'wib_local_scores';
export function saveLocalScore(score) { const scores = readLocalScores(); localStorage.setItem(KEY, JSON.stringify([...scores, Number(score)].filter(Number.isFinite).slice(-20))); }
export function readLocalScores() { try { const value = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(value) ? value.filter(Number.isFinite) : []; } catch { return []; } }

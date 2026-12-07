export type Post = { id: string; caption: string; image_url?: string; author_id?: string; created_at?: string; view_count?: number };
export type Credentials = { email: string; password: string };
export type SessionResult = { ok: boolean; user?: { id: string; email?: string }; session?: { token: string } };

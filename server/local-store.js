import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID, createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export class LocalWibStore {
  constructor({ dataDir }) {
    this.dataDir = dataDir;
    this.uploadDir = join(dataDir, "uploads");
    this.dbPath = join(dataDir, "wib.sqlite");
    this.sessions = new Map();
    this.ready = this.init();
  }

  async init() {
    await mkdir(this.uploadDir, { recursive: true });
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, user_id TEXT UNIQUE NOT NULL REFERENCES users(id), display_name TEXT, created_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY, author_id TEXT NOT NULL REFERENCES users(id), image_path TEXT NOT NULL, caption TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, deleted_at TEXT, view_count INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS likes (post_id TEXT NOT NULL REFERENCES posts(id), user_id TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL, PRIMARY KEY (post_id, user_id));
    `);
  }

  async readyStore() { await this.ready; }
  close() { this.db?.close(); }
  hash(value) { return createHash("sha256").update(value).digest("hex"); }
  now() { return new Date().toISOString(); }
  token() { return randomUUID(); }
  userFromToken(token) {
    const id = this.sessions.get(token);
    return id ? this.db.prepare("SELECT id, email FROM users WHERE id = ?").get(id) : null;
  }
  validateImage(image) {
    if (!image || !image.bytes || !image.size || image.size > MAX_IMAGE_BYTES) return "invalid_image";
    if (!String(image.type || "").startsWith("image/")) return "invalid_image_type";
    return null;
  }

  async signUp(email, password) {
    await this.readyStore();
    if (!email || !password) return { ok: false, error: "invalid_credentials" };
    if (this.db.prepare("SELECT id FROM users WHERE email = ?").get(email)) return { ok: false, error: "user_exists" };
    const id = randomUUID(), now = this.now();
    this.db.prepare("INSERT INTO users VALUES (?, ?, ?, ?)").run(id, email, this.hash(password), now);
    this.db.prepare("INSERT INTO profiles VALUES (?, ?, ?, ?)").run(randomUUID(), id, null, now);
    return { ok: true, user: { id, email } };
  }

  async signIn(email, password) {
    await this.readyStore();
    const user = this.db.prepare("SELECT id, email, password_hash FROM users WHERE email = ?").get(email);
    if (!user || user.password_hash !== this.hash(password)) return { ok: false, error: "invalid_credentials" };
    const token = this.token(); this.sessions.set(token, user.id);
    return { ok: true, token, user: { id: user.id, email: user.email } };
  }

  async createPost({ token, caption, image }) {
    await this.readyStore();
    const user = this.userFromToken(token);
    if (!user) return { ok: false, error: "unauthenticated" };
    if (!caption?.trim()) return { ok: false, error: "invalid_caption" };
    const imageError = this.validateImage(image); if (imageError) return { ok: false, error: imageError };
    const id = randomUUID(), filename = `${id}-${String(image.name || "image").replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    await writeFile(join(this.uploadDir, filename), image.bytes);
    const now = this.now();
    this.db.prepare("INSERT INTO posts VALUES (?, ?, ?, ?, ?, ?, NULL, 0)").run(id, user.id, filename, caption.trim(), now, now);
    return { ok: true, post: { id, author_id: user.id, caption: caption.trim(), image_path: filename, created_at: now, view_count: 0 } };
  }

  async listPosts() {
    await this.readyStore();
    const posts = this.db.prepare("SELECT id, author_id, image_path, caption, created_at, view_count FROM posts WHERE deleted_at IS NULL ORDER BY created_at DESC, id DESC").all();
    const update = this.db.prepare("UPDATE posts SET view_count = view_count + 1 WHERE id = ?");
    posts.forEach((post) => { update.run(post.id); post.view_count += 1; });
    return { ok: true, posts };
  }

  async deletePost({ token, postId }) {
    await this.readyStore();
    const user = this.userFromToken(token); if (!user) return { ok: false, error: "unauthenticated" };
    const post = this.db.prepare("SELECT author_id FROM posts WHERE id = ? AND deleted_at IS NULL").get(postId);
    if (!post) return { ok: false, error: "not_found" };
    if (post.author_id !== user.id) return { ok: false, error: "forbidden" };
    this.db.prepare("UPDATE posts SET deleted_at = ? WHERE id = ?").run(this.now(), postId);
    this.db.prepare("DELETE FROM likes WHERE post_id = ?").run(postId);
    return { ok: true };
  }

  async exportData() {
    await this.readyStore();
    const database = join(this.dataDir, "wib-export.sqlite");
    await copyFile(this.dbPath, database);
    return { ok: true, database, manifest: { exported_at: this.now(), database: "wib-export.sqlite", uploads: this.uploadDir } };
  }
}

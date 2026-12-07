import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { LocalWibStore } from "./local-store.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.PORT || 8000);
const dataDir = process.env.WIB_DATA_DIR || join(root, "data");
const store = new LocalWibStore({ dataDir });

const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
};

function sendJson(res, status, body) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

async function body(req) {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

async function staticFile(res, pathname) {
  const requested = pathname === "/" ? "/index.html" : pathname;
  const safe = normalize(requested).replace(/^([.][.][\\/])+/, "");
  const file = join(root, safe);
  if (!file.startsWith(root)) return false;
  try {
    const content = await readFile(file);
    res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    res.end(content);
    return true;
  } catch { return false; }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      const input = req.method === "POST" ? await body(req) : {};
      let result;
      if (req.method === "POST" && url.pathname === "/api/auth/signup") result = await store.signUp(input.email, input.password);
      else if (req.method === "POST" && url.pathname === "/api/auth/signin") result = await store.signIn(input.email, input.password);
      else if (req.method === "POST" && url.pathname === "/api/posts") {
        const image = input.image ? { ...input.image, bytes: Buffer.from(input.image.bytesBase64 || "", "base64") } : null;
        result = await store.createPost({ token: req.headers.authorization?.replace(/^Bearer /, ""), caption: input.caption, image });
      } else if (req.method === "GET" && url.pathname === "/api/posts") result = await store.listPosts();
      else if (req.method === "DELETE" && url.pathname.startsWith("/api/posts/")) result = await store.deletePost({ token: req.headers.authorization?.replace(/^Bearer /, ""), postId: url.pathname.split("/").pop() });
      else if (req.method === "POST" && url.pathname === "/api/export") result = await store.exportData();
      else return sendJson(res, 404, { ok: false, error: "not_found" });
      return sendJson(res, result.ok ? 200 : 400, result);
    }
    if (!(await staticFile(res, url.pathname))) sendJson(res, 404, { ok: false, error: "not_found" });
  } catch (error) {
    sendJson(res, 400, { ok: false, error: "invalid_request", message: error.message });
  }
});

await store.readyStore();
server.listen(port, "127.0.0.1", () => console.log(`WIB lokal berjalan di http://localhost:${port}`));

process.on("SIGINT", () => { store.close(); server.close(() => process.exit(0)); });

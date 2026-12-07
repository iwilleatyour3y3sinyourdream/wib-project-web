import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { LocalWibStore } from "../server/local-store.js";

const root = await mkdtemp(`${tmpdir()}\\wib-test-`);
const store = new LocalWibStore({ dataDir: root });
let passed = 0;
let failed = 0;

function check(condition, label) {
  if (!condition) {
    failed += 1;
    console.error(`FAIL: ${label}`);
    return;
  }
  passed += 1;
  console.log(`PASS: ${label}`);
}

try {
  let result = await store.signUp("a@contoh.com", "sandi123");
  check(result.ok, "API lokal signUp berhasil");
  result = await store.signIn("a@contoh.com", "sandi123");
  check(result.ok && result.token, "API lokal signIn menghasilkan session token");

  result = await store.createPost({
    token: result.token,
    caption: "Post lokal",
    image: { name: "foto.png", type: "image/png", size: 1024, bytes: Buffer.from("image") },
  });
  check(result.ok && result.post, "API lokal membuat post dan menyimpan gambar");

  const listed = await store.listPosts();
  check(listed.ok && listed.posts.length === 1, "API lokal membaca feed");
  check(listed.posts[0].view_count === 1, "view dihitung satu kali per response feed");

  const deleted = await store.deletePost({ token: "invalid-token", postId: result.post.id });
  check(!deleted.ok && deleted.error === "unauthenticated", "token invalid ditolak");

  const exportResult = await store.exportData();
  check(exportResult.ok && exportResult.manifest && exportResult.database, "export database lokal menghasilkan manifest");
} finally {
  store.close();
  await rm(root, { recursive: true, force: true });
}

console.log(`Hasil API lokal: ${passed} lulus, ${failed} gagal`);
if (failed) process.exit(1);

// Tes prototipe lokal untuk Supabase adapter (Task 1 sisa + Task 3).
// Dijalankan dengan: node test/supabase-adapter.test.js
// Menggunakan mock Supabase (localStorage) sebagai simulasi;
// bukti provider nyata butuh Docker atau hosted project setelah approval.
import { createWibAdapter } from "../js/supabase-adapter.js";

class MockStorage {
  constructor() { this.data = new Map(); }
  getItem(k) { return this.data.has(k) ? this.data.get(k) : null; }
  setItem(k, v) { this.data.set(k, String(v)); }
  removeItem(k) { this.data.delete(k); }
  clear() { this.data.clear(); }
}

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { passed++; console.log("PASS:", msg); }
  else { failed++; console.error("FAIL:", msg); }
}

function reset() {
  const s = new MockStorage();
  s.setItem("wib_users", JSON.stringify([]));
  s.setItem("wib_profiles", JSON.stringify([]));
  s.setItem("wib_posts", JSON.stringify([]));
  s.setItem("wib_likes", JSON.stringify([]));
  s.setItem("wib_views", JSON.stringify({}));
  return s;
}

function getProfiles(storage) {
  return JSON.parse(storage.getItem("wib_profiles") || "[]");
}

async function run() {
  const s = reset();
  const adapter = createWibAdapter({ storage: s });

  console.log("\n== Auth: signUp ==");
  let r = await adapter.signUp("a@contoh.com", "sandi123");
  assert(r.ok && r.user && r.user.id, "signUp berhasil membuat user");
  assert(r.user.email === "a@contoh.com", "email user cocok");

  r = await adapter.signUp("a@contoh.com", "sandi123");
  assert(!r.ok && r.error === "user_exists", "signUp email duplikat ditolak");

  console.log("\n== Auth: signIn ==");
  r = await adapter.signIn("a@contoh.com", "salah");
  assert(!r.ok && r.error === "invalid_credentials", "sandi salah ditolak");

  r = await adapter.signIn("a@contoh.com", "sandi123");
  assert(r.ok && r.user, "signIn dengan kredensial benar berhasil");

  const me = await adapter.getCurrentUser();
  assert(me && me.id === r.user.id, "getCurrentUser mengembalikan user yang login");

  await adapter.signOut();
  const me2 = await adapter.getCurrentUser();
  assert(!me2, "setelah signOut, getCurrentUser kosong");

  console.log("\n== Auth: protected write ==");
  r = await adapter.createPost({ image: "img.png", caption: "hai" });
  assert(!r.ok && r.error === "unauthenticated", "anonim tidak bisa buat post");

  console.log("\n== Post: create ==");
  await adapter.signIn("a@contoh.com", "sandi123");
  r = await adapter.createPost({ image: "img1.png", caption: "Postingan pertama" });
  assert(r.ok && r.post && r.post.id, "user login bisa buat post");
  assert(r.post.caption === "Postingan pertama", "caption tersimpan");
  assert(r.post.author_id === me.id, "author_id adalah user yang login");
  assert(r.post.view_count === 0, "view_count awal 0");

  await new Promise((res) => setTimeout(res, 15));
  r = await adapter.createPost({ image: "img2.png", caption: "Postingan kedua" });
  assert(r.ok, "bisa buat post kedua");

  console.log("\n== Post: list (chronological DESC) ==");
  const list = await adapter.listPosts();
  assert(list.ok && list.posts.length === 2, "list mengembalikan 2 postingan");
  assert(list.posts[0].caption === "Postingan kedua", "terbaru di atas (DESC created_at)");

  console.log("\n== Post: view count ==");
  const first = list.posts[0];
  assert(first.view_count === 1, "view ditambah 1 setelah list berhasil (list pertama)");
  const list2 = await adapter.listPosts();
  const firstAgain = list2.posts.find((p) => p.id === list.posts[0].id);
  assert(firstAgain.view_count === 2, "view ditambah lagi pada list berikutnya (list kedua)");

  console.log("\n== Post: owner edit caption ==");
  r = await adapter.updatePostCaption(list.posts[1].id, "Caption diperbarui");
  assert(r.ok && r.post.caption === "Caption diperbarui", "pemilik bisa edit caption");

  console.log("\n== Post: other-user edit denied ==");
  await adapter.signUp("b@contoh.com", "sandi123");
  await adapter.signIn("b@contoh.com", "sandi123");
  r = await adapter.updatePostCaption(list.posts[1].id, "Usaha orang lain");
  assert(!r.ok && r.error === "forbidden", "bukan pemilik tidak bisa edit");
  // Kembali ke a untuk delete dan like
  await adapter.signIn("a@contoh.com", "sandi123");

  console.log("\n== Post: owner delete ==");
  r = await adapter.deletePost(list.posts[0].id);
  assert(r.ok, "pemilik bisa hapus post");
  const afterDelete = await adapter.listPosts();
  assert(afterDelete.posts.length === 1, "post terhapus dari feed");

  console.log("\n== Like: idempotent ==");
  const postId = (await adapter.listPosts()).posts[0].id;
  let like1 = await adapter.setPostLike(postId, true);
  assert(like1.ok && like1.liked === true && like1.likeCount === 1, "like pertama berhasil");
  let like2 = await adapter.setPostLike(postId, true);
  assert(like2.ok && like2.liked === true && like2.likeCount === 1, "like ulang (idemeten) tidak tambah duplikat");
  let like3 = await adapter.setPostLike(postId, false);
  assert(like3.ok && like3.liked === false && like3.likeCount === 0, "unlike berhasil");

  console.log("\n== Like: other user ==");
  await adapter.signUp("c@contoh.com", "sandi123");
  await adapter.signIn("c@contoh.com", "sandi123");
  const likeC = await adapter.setPostLike(postId, true);
  assert(likeC.ok && likeC.likeCount === 1, "user lain bisa like post sendiri");

  console.log("\n== Auth: requestPasswordReset ==");
  r = await adapter.requestPasswordReset("a@contoh.com");
  assert(r.ok, "requestPasswordReset untuk email terdaftar berhasil");
  r = await adapter.requestPasswordReset("tidakada@contoh.com");
  assert(r.ok && r.error === undefined, "requestPasswordReset tidak reveal apakah email terdaftar");

  console.log("\n== Profile: upsert on sign-up ==");
  const profiles = getProfiles(s);
  const profA = profiles.find((p) => p.user_id === me.id);
  assert(profA, "profil dibuat otomatis saat sign-up");
  assert(profA.display_name === null, "display_name awal null");

  console.log("\n== Profile: update display name ==");
  await adapter.signIn("a@contoh.com", "sandi123");
  r = await adapter.updateProfile({ display_name: "Asep" });
  assert(r.ok && r.profile.display_name === "Asep", "pemilik bisa update display_name");
  const profA2 = getProfiles(s).find((p) => p.user_id === me.id);
  assert(profA2.display_name === "Asep", "display_name tersimpan");

  r = await adapter.updateProfile({ display_name: "" });
  assert(!r.ok && r.error === "invalid_display_name", "display_name kosong ditolak");

  console.log("\n== Auth: concurrent sign-up ==");
  const r1 = adapter.signUp("d@contoh.com", "sandi123");
  const r2 = adapter.signUp("d@contoh.com", "sandi123");
  const [res1, res2] = await Promise.all([r1, r2]);
  const successes = [res1, res2].filter((x) => x.ok).length;
  assert(successes === 1, "concurrent sign-up email sama: hanya satu berhasil");

  console.log("\n== Task 4: validation ==");
  const invalidCaption = await adapter.createPost({ image: "photo.png", caption: "" });
  assert(!invalidCaption.ok && invalidCaption.error === "invalid_caption", "caption kosong ditolak");
  const invalidImage = await adapter.createPost({ image: "", caption: "Caption valid" });
  assert(!invalidImage.ok && invalidImage.error === "invalid_image", "gambar kosong ditolak");
  const oversizedImage = await adapter.createPost({ image: { name: "large.png", size: 6 * 1024 * 1024, type: "image/png" }, caption: "Caption valid" });
  assert(!oversizedImage.ok && oversizedImage.error === "image_too_large", "gambar oversized ditolak");

  console.log("\n== Task 4: owner and object boundary ==");
  const ownPost = await adapter.createPost({ image: { name: "photo.png", size: 1024, type: "image/png" }, caption: "Post pemilik" });
  assert(ownPost.ok, "post dengan gambar valid berhasil dibuat");
  await adapter.signIn("b@contoh.com", "sandi123");
  const otherEdit = await adapter.updatePostCaption(ownPost.post.id, "Diubah orang lain");
  assert(!otherEdit.ok && otherEdit.error === "forbidden", "akun lain tidak bisa mengubah caption");
  const otherDelete = await adapter.deletePost(ownPost.post.id);
  assert(!otherDelete.ok && otherDelete.error === "forbidden", "akun lain tidak bisa menghapus post");
  const otherLike = await adapter.setPostLike(ownPost.post.id, true);
  assert(otherLike.ok && otherLike.likeCount === 1, "akun lain bisa like tanpa mengambil kepemilikan");

  console.log(`\nHasil: ${passed} lulus, ${failed} gagal`);
  process.exitCode = failed > 0 ? 1 : 0;
}

run().catch((err) => {
  console.error("ERROR:", err.message);
  process.exitCode = 1;
});

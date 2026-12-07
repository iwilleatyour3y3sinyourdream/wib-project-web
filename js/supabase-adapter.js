// WIB Supabase adapter — prototipe lokal (simulasi localStorage).
// Untuk produksi, ganti backend dengan @supabase/supabase-js nyata.
// CATATAN KEAMANAN: prototipe ini menyimpan password dalam bentuk hash sederhana
// di localStorage hanya untuk uji lokal. Produksi harus menggunakan Supabase Auth
// yang mengelola kredensial, tidak menyimpan password di tabel WIB.
export function createWibAdapter({ storage }) {
  const USERS_KEY = "wib_users";
  const PROFILES_KEY = "wib_profiles";
  const POSTS_KEY = "wib_posts";
  const LIKES_KEY = "wib_likes";
  const VIEWS_KEY = "wib_views";
  const CURRENT_USER_KEY = "wib_current_user";

  function get(key, def) {
    try {
      const raw = storage.getItem(key);
      return raw === null ? def : JSON.parse(raw);
    } catch {
      return def;
    }
  }

  function set(key, value) {
    storage.setItem(key, JSON.stringify(value));
  }

  function now() {
    return new Date().toISOString();
  }

  function uid() {
    return `${now()}-${Math.random().toString(36).slice(2)}`;
  }

  function hashPwd(pwd) {
    // Hash sangat sederhana untuk prototipe lokal; bukan untuk produksi.
    let h = 0;
    for (let i = 0; i < pwd.length; i++) {
      h = ((h << 5) - h + pwd.charCodeAt(i)) | 0;
    }
    return String(h);
  }

  function getCurrentUser() {
    return get(CURRENT_USER_KEY, null);
  }

  function setCurrentUser(user) {
    if (user) set(CURRENT_USER_KEY, user);
    else storage.removeItem(CURRENT_USER_KEY);
  }

  function findPost(posts, postId) {
    return posts.find((p) => p.id === postId);
  }

  function clonePost(post) {
    return { ...post };
  }

  return {
    async signUp(email, password) {
      const users = get(USERS_KEY, []);
      if (users.find((u) => u.email === email)) {
        return { ok: false, error: "user_exists" };
      }
      const user = { id: uid(), email, password_hash: hashPwd(password), created_at: now() };
      users.push(user);
      set(USERS_KEY, users);
      const profile = { id: uid(), user_id: user.id, display_name: null, avatar_url: null, created_at: now() };
      const profiles = get(PROFILES_KEY, []);
      profiles.push(profile);
      set(PROFILES_KEY, profiles);
      // signUp tidak auto-login; pemanggil harus signIn terpisah.
      return { ok: true, user };
    },

    async signIn(email, password) {
      const users = get(USERS_KEY, []);
      const user = users.find((u) => u.email === email);
      if (!user) return { ok: false, error: "invalid_credentials" };
      if (user.password_hash !== hashPwd(password)) {
        return { ok: false, error: "invalid_credentials" };
      }
      setCurrentUser(user);
      return { ok: true, user };
    },

    async signOut() {
      setCurrentUser(null);
      return { ok: true };
    },

    async getCurrentUser() {
      return getCurrentUser();
    },

    async createPost({ image, caption }) {
      const user = getCurrentUser();
      if (!user) return { ok: false, error: "unauthenticated" };
      if (typeof caption !== "string" || caption.trim() === "") {
        return { ok: false, error: "invalid_caption" };
      }
      if (caption.length > 2000) {
        return { ok: false, error: "caption_too_long" };
      }
      if (!image || (typeof image === "string" && image.trim() === "")) {
        return { ok: false, error: "invalid_image" };
      }
      if (typeof image === "object") {
        if (typeof image.size !== "number" || image.size <= 0) {
          return { ok: false, error: "invalid_image" };
        }
        if (image.size > 5 * 1024 * 1024) {
          return { ok: false, error: "image_too_large" };
        }
        if (typeof image.type === "string" && !image.type.startsWith("image/")) {
          return { ok: false, error: "invalid_image_type" };
        }
      }
      const post = {
        id: uid(),
        author_id: user.id,
        image,
        caption,
        created_at: now(),
        updated_at: now(),
        deleted_at: null,
        moderation_status: "active",
        view_count: 0,
      };
      const posts = get(POSTS_KEY, []);
      posts.push(post);
      set(POSTS_KEY, posts);
      return { ok: true, post: clonePost(post) };
    },

    async listPosts(cursor) {
      let posts = get(POSTS_KEY, [])
        .filter((p) => !p.deleted_at && p.moderation_status === "active")
        .map(clonePost);
      posts.sort((a, b) => {
        if (b.created_at !== a.created_at) return b.created_at < a.created_at ? -1 : 1;
        return b.id < a.id ? -1 : b.id > a.id ? 1 : 0;
      });
      if (cursor) {
        const idx = posts.findIndex((p) => p.id === cursor);
        posts = idx === -1 ? posts : posts.slice(idx + 1);
      }
      const page = posts.slice(0, 20);
      const nextCursor = page.length === 20 ? page[page.length - 1].id : null;

      // Hitung view sekali per postingan dalam respons yang berhasil
      const views = get(VIEWS_KEY, {});
      for (const p of page) {
        views[p.id] = (views[p.id] || 0) + 1;
        p.view_count = views[p.id];
      }
      set(VIEWS_KEY, views);

      return { ok: true, posts: page, nextCursor };
    },

    async updatePostCaption(postId, caption) {
      const user = getCurrentUser();
      if (!user) return { ok: false, error: "unauthenticated" };
      const posts = get(POSTS_KEY, []);
      const idx = posts.findIndex((p) => p.id === postId);
      if (idx === -1) return { ok: false, error: "not_found" };
      const post = posts[idx];
      if (post.author_id !== user.id) return { ok: false, error: "forbidden" };
      if (post.deleted_at || post.moderation_status !== "active") {
        return { ok: false, error: "not_found" };
      }
      post.caption = caption;
      post.updated_at = now();
      posts[idx] = post;
      set(POSTS_KEY, posts);
      return { ok: true, post: clonePost(post) };
    },

    async deletePost(postId) {
      const user = getCurrentUser();
      if (!user) return { ok: false, error: "unauthenticated" };
      const posts = get(POSTS_KEY, []);
      const idx = posts.findIndex((p) => p.id === postId);
      if (idx === -1) return { ok: false, error: "not_found" };
      const post = posts[idx];
      if (post.author_id !== user.id) return { ok: false, error: "forbidden" };
      post.deleted_at = now();
      post.moderation_status = "deleted";
      posts[idx] = post;
      set(POSTS_KEY, posts);
      // Hapus like pada post yang dihapus
      const likes = get(LIKES_KEY, []).filter((l) => l.post_id !== postId);
      set(LIKES_KEY, likes);
      return { ok: true };
    },

    async requestPasswordReset(email) {
      // Tidak reveal apakah email terdaftar (security best practice).
      const users = get(USERS_KEY, []);
      const user = users.find((u) => u.email === email);
      if (!user) {
        return { ok: true };
      }
      return { ok: true };
    },

    async updateProfile({ display_name }) {
      const user = getCurrentUser();
      if (!user) return { ok: false, error: "unauthenticated" };
      if (display_name === undefined || display_name === null || display_name.trim() === "") {
        return { ok: false, error: "invalid_display_name" };
      }
      const name = display_name.trim();
      const profiles = get(PROFILES_KEY, []);
      const idx = profiles.findIndex((p) => p.user_id === user.id);
      if (idx === -1) {
        const profile = {
          id: uid(),
          user_id: user.id,
          display_name: name,
          avatar_url: null,
          created_at: now(),
        };
        profiles.push(profile);
        set(PROFILES_KEY, profiles);
        return { ok: true, profile };
      }
      profiles[idx].display_name = name;
      set(PROFILES_KEY, profiles);
      return { ok: true, profile: profiles[idx] };
    },

    async setPostLike(postId, liked) {
      const user = getCurrentUser();
      if (!user) return { ok: false, error: "unauthenticated" };
      const posts = get(POSTS_KEY, []);
      const post = findPost(posts, postId);
      if (!post || post.deleted_at || post.moderation_status !== "active") {
        return { ok: false, error: "not_found" };
      }
      const likes = get(LIKES_KEY, []);
      let newLikes;
      if (liked) {
        const existing = likes.find((l) => l.post_id === postId && l.user_id === user.id);
        if (!existing) {
          newLikes = [...likes, { id: uid(), post_id: postId, user_id: user.id, created_at: now() }];
        } else {
          newLikes = likes;
        }
      } else {
        newLikes = likes.filter((l) => !(l.post_id === postId && l.user_id === user.id));
      }
      set(LIKES_KEY, newLikes);
      const likeCount = newLikes.filter((l) => l.post_id === postId).length;
      return { ok: true, liked: Boolean(liked), likeCount };
    },
  };
}

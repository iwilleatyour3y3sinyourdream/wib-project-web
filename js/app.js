// WIB app shell: inisialisasi intro sekali per sesi dan penanda mode placeholder.
// Backend/auth/feed belum terhubung; ini sengaja tidak tirai agar tidak menipu.
import { WIBIntro } from "./intro.js";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("wib-intro");
  const skip = document.getElementById("wib-intro-skip");
  const backdrop = document.getElementById("wib-intro-backdrop");

  if (container) {
    WIBIntro.init({
      container,
      skipButton: skip,
      onDone: () => {
        if (backdrop) backdrop.remove();
      },
      maxMs: 2000,
    });
  }

  // Tandai kontrol yang belum terhubung ke backend agar jelas kepada pengguna.
  document.querySelectorAll("[data-wib-placeholder]").forEach((el) => {
    el.title = "Fitur ini belum tersambung ke backend; tunggu verifikasi penyedia gratis dan persetujuan pemilik.";
  });
});

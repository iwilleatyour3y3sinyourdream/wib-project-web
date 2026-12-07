// WIB intro: sekali per sesi, maksimal 2 detik, bypass jika reduced-motion atau sessionStorage tidak tersedia.
export const WIBIntro = {
  init({
    container,
    skipButton,
    onDone,
    maxMs = 2000,
    forceReducedMotion = false,
  } = {}) {
    const SEEN_KEY = "wib_intro_seen";

    let storageAvailable = true;
    if (typeof sessionStorage !== "undefined") {
      try {
        sessionStorage.getItem(SEEN_KEY);
      } catch {
        storageAvailable = false;
      }
    } else {
      storageAvailable = false;
    }

    const reduced =
      forceReducedMotion ||
      (typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const finish = () => {
      if (container) container.style.display = "none";
      if (typeof onDone === "function") onDone();
    };

    const markSeen = () => {
      if (storageAvailable) {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          // storage tersedia tapi penolakan kuota; abaikan, tampilkan tetap dilewati
        }
      }
    };

    const clearTimer = (timer) => {
      if (timer) clearTimeout(timer);
    };

    if (!storageAvailable || reduced) {
      finish();
      markSeen();
      return;
    }

    const seen = sessionStorage.getItem(SEEN_KEY);
    if (seen === "1") {
      finish();
      return;
    }

    if (container) container.style.display = "";

    let timer = null;
    if (maxMs > 0) {
      timer = setTimeout(() => {
        timer = null;
        markSeen();
        finish();
      }, maxMs);
    }

    if (skipButton) {
      const handleSkip = () => {
        clearTimer(timer);
        timer = null;
        markSeen();
        finish();
      };
      skipButton.addEventListener("click", handleSkip, { once: true });
    }
  },
};

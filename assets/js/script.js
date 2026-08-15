/* ==========================================================================
   MEU BLOG TECH — script.js
   1. Tema claro/escuro (persistente + respeita preferência do sistema)
   2. Transições de cor suaves (a troca em si acontece via CSS, ver style.css)
   3. Reações (❤️ / 👍) persistentes por post
   4. Navbar com sombra ao rolar + revelação dos cards ao entrar na tela
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 1. Tema claro/escuro ---------- */
  const root = document.documentElement;
  const STORAGE_KEY = "meu-blog-tech:theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    });
  }

  applyTheme(getPreferredTheme());

  document.addEventListener("click", (e) => {
    const toggle = e.target.closest(".theme-toggle");
    if (!toggle) return;
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // acompanha mudança do SO se o usuário nunca escolheu manualmente
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? "dark" : "light");
    }
  });

  /* ---------- 2. Navbar com sombra ao rolar ---------- */
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 3. Revelação dos cards ao entrar na viewport ---------- */
  const revealTargets = document.querySelectorAll(".card");
  if ("IntersectionObserver" in window && revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("in-view"), i * 60);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- 4. Reações (like/heart) persistentes ---------- */
  const REACT_KEY = "meu-blog-tech:reactions";

  function loadReactions() {
    try {
      return JSON.parse(localStorage.getItem(REACT_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveReactions(data) {
    localStorage.setItem(REACT_KEY, JSON.stringify(data));
  }

  function reactionId(btn) {
    const card = btn.closest("[data-post-id]");
    const postId = card ? card.dataset.postId : "global";
    return `${postId}:${btn.dataset.kind}`;
  }

  function paint(btn, base, active) {
    const countEl = btn.querySelector(".count");
    countEl.textContent = active ? base + 1 : base;
    btn.classList.toggle("is-active", active);
  }

  function initReactions() {
    const data = loadReactions();
    document.querySelectorAll(".react-btn").forEach((btn) => {
      const id = reactionId(btn);
      const base = parseInt(btn.dataset.base || "0", 10);
      const active = !!data[id];
      paint(btn, base, active);
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".react-btn");
    if (!btn) return;
    const id = reactionId(btn);
    const data = loadReactions();
    data[id] = !data[id];
    saveReactions(data);
    const base = parseInt(btn.dataset.base || "0", 10);
    paint(btn, base, data[id]);
    btn.classList.remove("pop");
    // força reflow para reiniciar a animação
    void btn.offsetWidth;
    btn.classList.add("pop");
  });

  initReactions();
})();

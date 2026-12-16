(function () {
  const VALID_VIEWS = ["overview", "experience", "projects"];
  const STORAGE_KEY = "raul-monograph-theme";

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const themeBtn = document.getElementById("theme-toggle");
  const copyBtn = document.getElementById("copy-email");
  const copyFeedback = document.getElementById("copy-feedback");

  function setView(viewName, updateHash) {
    const view = VALID_VIEWS.includes(viewName) ? viewName : "overview";

    tabs.forEach((tab) => {
      const selected = tab.dataset.view === view;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      const match = panel.id === "panel-" + view;
      panel.hidden = !match;
    });

    if (updateHash) {
      const targetHash = view === "overview" ? "" : "#" + view;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash || window.location.pathname);
      }
    }
  }

  const ICON_MOON =
    '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN =
    '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.innerHTML = isDark ? ICON_SUN + "<span>Light</span>" : ICON_MOON + "<span>Dark</span>";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    applyTheme(next);
  }

  // Tab click handlers
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setView(tab.dataset.view, true);
    });

    // Keyboard navigation between tabs (Left/Right/Home/End)
    tab.addEventListener("keydown", (event) => {
      const idx = tabs.indexOf(tab);
      let nextIdx = null;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIdx = 0;
      if (event.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        tabs[nextIdx].focus();
        setView(tabs[nextIdx].dataset.view, true);
      }
    });
  });

  // In-page view trigger links (e.g., name resets to overview, cue switches tab)
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const target = el.dataset.goto;
      setView(target, true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Theme toggle button
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  // Respect OS theme changes if user has not manually chosen one
  if (window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", (event) => {
      let saved = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch (_) {}
      if (!saved) {
        applyTheme(event.matches ? "dark" : "light");
      }
    });
  }

  // Copy email helper
  if (copyBtn && copyFeedback) {
    let feedbackTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = "raujimenez@outlook.com";
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = "Copied";
        copyFeedback.hidden = false;
      } catch (_) {
        window.location.href = "mailto:" + email;
        return;
      }
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        copyFeedback.hidden = true;
      }, 2000);
    });
  }

  // Sync with URL hash on load and hashchange
  function initViewFromHash() {
    const raw = window.location.hash.replace(/^#/, "").toLowerCase();
    setView(VALID_VIEWS.includes(raw) ? raw : "overview", false);
  }

  window.addEventListener("hashchange", initViewFromHash);

  // Initialize theme button state & initial view
  const initialTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(initialTheme);
  initViewFromHash();
})();

(function () {
  const KEY = "ss-redesign-theme";
  const root = document.documentElement;

  function getInitial() {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((el) => {
      el.textContent = theme === "dark" ? "☀" : "☾";
      el.setAttribute("title", theme === "dark" ? "라이트 모드" : "다크 모드");
    });
  }

  function toggle() {
    const current = root.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(KEY, next);
    apply(next);
  }

  apply(getInitial());

  document.addEventListener("click", function (e) {
    const t = e.target.closest("[data-theme-toggle]");
    if (t) {
      e.preventDefault();
      toggle();
    }
  });
})();

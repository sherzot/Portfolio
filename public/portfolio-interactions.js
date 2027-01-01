/* Progressive enhancement for the static portfolio. No framework hydration. */
(() => {
  const root = document.documentElement;
  const theme = document.querySelector("[data-theme-toggle]");
  if (theme) {
    theme.hidden = false;
    theme.addEventListener("click", () => {
      const dark = root.classList.toggle("dark");
      try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch { /* Theme still works. */ }
    });
  }

  // Animate only when the current role is in view; CSS owns the finite pulse.
  const currentRole = document.querySelector('.timeline-row[data-current="true"]');
  if (currentRole && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        currentRole.classList.add("timeline-pulse");
        observer.disconnect();
      }
    });
    observer.observe(currentRole);
  }

  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const button = form.querySelector("button[type=submit]");
  const status = form.querySelector("[role=status]");
  if (!button || !status) return;
  const label = button.textContent;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const payload = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") payload.append(key, value);
    });
    button.disabled = true;
    button.textContent = form.dataset.sending;
    form.setAttribute("aria-busy", "true");
    status.textContent = "";
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(form.getAttribute("action"), {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
        signal: controller.signal
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      status.textContent = form.dataset.sent;
    } catch {
      status.textContent = form.dataset.error;
    } finally {
      window.clearTimeout(timeout);
      button.disabled = false;
      button.textContent = label;
      form.setAttribute("aria-busy", "false");
    }
  });
})();

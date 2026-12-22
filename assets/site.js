const root = document.documentElement;
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let preference;
try { preference = localStorage.getItem("theme"); } catch {}

function applyTheme() {
  root.dataset.theme = preference || (systemTheme.matches ? "dark" : "light");
}
applyTheme();
systemTheme.addEventListener("change", applyTheme);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#theme").addEventListener("click", () => {
    preference = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme();
    try { localStorage.setItem("theme", preference); } catch {}
  });
  if (!navigator.clipboard) return;
  for (const code of document.querySelectorAll(".prose pre > code")) {
    const button = document.createElement("button");
    button.className = "copy";
    button.textContent = "Copy";
    code.before(button);
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      setTimeout(() => { button.textContent = "Copy"; }, 1500);
    });
  }
});

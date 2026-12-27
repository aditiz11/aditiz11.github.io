// 1. Show one page at a time, without reloading
const pages = document.querySelectorAll("main section");
function showPage() {
  const id = ["projects", "about"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  pages.forEach(p => p.hidden = p.id !== id);
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}
window.addEventListener("hashchange", showPage);
showPage();

// 2. Small theme switch (navy is the default)
const buttons = document.querySelectorAll("[data-set]");
function setTheme(name) {
  document.documentElement.dataset.theme = name;
  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.set === name));
  try { localStorage.setItem("colour", name); } catch (e) {}
}
buttons.forEach(b => b.addEventListener("click", () => setTheme(b.dataset.set)));
let saved = null;
try { saved = localStorage.getItem("colour"); } catch (e) {}
setTheme(["navy", "light"].includes(saved) ? saved : "navy");

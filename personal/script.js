// 1. Draw a flower: six petals rotated around a yellow centre
function flower(x, y, size, colour) {
  let petals = "";
  for (let angle = 0; angle < 360; angle += 60) {
    petals += `<ellipse cy="-24" rx="14" ry="25" style="fill:var(${colour})" transform="rotate(${angle})"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${size})"><g class="bloom">${petals}<circle r="11" fill="#f2c14e"/></g></g>`;
}

// 2. Place leaves and flowers in three corners
const leaf = '<ellipse cx="80" cy="95" rx="40" ry="13" style="fill:var(--leaf)" transform="rotate(35 80 95)"/>';
const corner = art => `<svg viewBox="0 0 220 220">${leaf}${art}</svg>`;
document.getElementById("flowers").innerHTML =
  corner(flower(125, 95, 1.1, "--petal1") + flower(75, 140, 0.55, "--petal2")) +
  corner(flower(120, 100, 0.95, "--petal2") + flower(170, 140, 0.5, "--petal1")) +
  corner(flower(105, 110, 0.9, "--petal1"));

// 3. Show one page at a time, without reloading
const pages = document.querySelectorAll("main section");
function showPage() {
  const id = ["projects", "about"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  pages.forEach(p => p.hidden = p.id !== id);
  document.querySelectorAll("nav a").forEach(a => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showPage);
showPage();

// 4. Small theme switch (midnight is the default)
const buttons = document.querySelectorAll("[data-set]");
function setTheme(name) {
  document.documentElement.dataset.theme = name;
  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.set === name));
  try { localStorage.setItem("colour", name); } catch (e) {}
}
buttons.forEach(b => b.addEventListener("click", () => setTheme(b.dataset.set)));
let saved = null;
try { saved = localStorage.getItem("colour"); } catch (e) {}
setTheme(saved || "midnight");

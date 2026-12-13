const $ = id => document.getElementById(id);
const root = document.documentElement.style;

// Build the zones from data
$("zones").innerHTML = ZONES.map(z => `
  <section class="zone" data-depth="${z.depth}">
    <h2>${z.name}</h2>
    <p class="range">${z.range}</p>
    <p>${z.text}</p>
    <button class="creature" aria-expanded="false">
      <span class="orb" aria-hidden="true">✦</span>
      <span class="info" aria-live="polite">Something is glowing. Tap to look.</span>
    </button>
  </section>`).join("");

// Discover animals
let found = 0;
$("total").textContent = ZONES.length;
document.querySelectorAll(".creature").forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("open")) return;
    const z = ZONES[i];
    btn.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    btn.querySelector(".orb").textContent = z.icon;
    btn.querySelector(".info").innerHTML = `<b>${z.animal}</b>${z.fact}`;
    $("found").textContent = ++found;
    showResult();
  });
});

function showResult() {
  const left = ZONES.length - found;
  $("result").textContent = left
    ? `10,935 metres, the Challenger Deep. You still have ${left} to find, so swim back up.`
    : "10,935 metres, the Challenger Deep. You found every animal. Master diver!";
}

// Depth, water color and darkness follow the scroll
const sections = [...document.querySelectorAll("section")];
const colors = [[17,131,176], [6,66,112], [3,27,61], [1,10,28], [0,3,10]];

function update() {
  const mid = scrollY + innerHeight / 2;
  const points = sections.map(s => [s.offsetTop + s.offsetHeight / 2, +s.dataset.depth]);
  let depth = 0;
  for (let i = 1; i < points.length; i++) {
    const [y0, d0] = points[i - 1], [y1, d1] = points[i];
    if (mid > y0) depth = d0 + (d1 - d0) * Math.min(1, (mid - y0) / (y1 - y0));
  }
  const p = scrollY / (document.body.scrollHeight - innerHeight) || 0;
  const t = p * (colors.length - 1);
  const i = Math.min(Math.floor(t), colors.length - 2);
  const c = colors[i].map((v, k) => Math.round(v + (colors[i + 1][k] - v) * (t - i)));
  const dark = Math.min(1, Math.max(0, (depth - 200) / 1500));

  root.setProperty("--water", `rgb(${c})`);
  root.setProperty("--dark", dark);
  Ocean.setDarkness(dark);
  $("depth").textContent = Math.round(depth).toLocaleString("en-US");
  $("fill").style.height = `${p * 100}%`;
}

// Torch follows mouse, finger and keyboard focus
function aim(x, y) { root.setProperty("--x", x + "px"); root.setProperty("--y", y + "px"); }
addEventListener("pointermove", e => aim(e.clientX, e.clientY));
addEventListener("pointerdown", e => aim(e.clientX, e.clientY));
addEventListener("focusin", e => {
  const r = e.target.getBoundingClientRect();
  aim(r.left + r.width / 2, r.top + r.height / 2);
});

addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
showResult();
update();
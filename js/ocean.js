// Drifting marine snow that turns into glowing plankton with depth
const Ocean = (() => {
  const canvas = document.getElementById("sea");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dots, dark = 0;

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    dots = Array.from({ length: Math.min(140, w / 8) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2.2 + .5, s: Math.random() * .4 + .1
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d, i) => {
      const lit = dark > .5 && i % 5 === 0;
      ctx.fillStyle = lit ? "#7df5e1" : "rgba(255,255,255,.35)";
      ctx.shadowColor = "#7df5e1";
      ctx.shadowBlur = lit ? 14 : 0;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function loop() {
    dots.forEach(d => {
      d.y -= d.s;
      d.x += Math.sin(d.y / 40) * .2;
      if (d.y < 0) d.y = h;
    });
    draw();
    requestAnimationFrame(loop);
  }

  addEventListener("resize", resize);
  resize();
  if (!still) loop();

  return { setDarkness(v) { dark = v; if (still) draw(); } };
})();
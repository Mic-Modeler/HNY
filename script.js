const screens = document.querySelectorAll(".screen");
function showScreen(id) {
  screens.forEach((s) => s.classList.toggle("active", s.id === id));
}

document.getElementById("open-hub-btn").addEventListener("click", () => {
  showScreen("hub-screen");
});

document.getElementById("open-letter-btn").addEventListener("click", () => {
  showScreen("letter-screen");
});

document.getElementById("open-gallery-btn").addEventListener("click", () => {
  showScreen("gallery-screen");
});

document.querySelectorAll(".back-btn").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.target));
});

const audio = document.getElementById("bg-music");
const vinylDisc = document.getElementById("vinyl-disc");
document.getElementById("toggle-music-btn").addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      vinylDisc.classList.add("spinning");
    } catch {
      alert("Maglagay muna ng music.mp3 sa repository folder.");
    }
  } else {
    audio.pause();
    vinylDisc.classList.remove("spinning");
  }
});

// Fireworks animation on Page 1
const canvas = document.getElementById("fireworks-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function spawnBurst() {
  const cx = canvas.width / 2;
  const cy = canvas.height * 0.48;
  for (let i = 0; i < 85; i++) {
    const angle = (Math.PI * 2 * i) / 85;
    const speed = 1.6 + Math.random() * 4.8;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: i % 2 === 0 ? "#f4d8c8" : "#ffd6a5"
    });
  }
}

spawnBurst();
setInterval(spawnBurst, 2000);

function animate() {
  ctx.fillStyle = "rgba(44, 4, 12, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.alpha > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03;
    p.alpha *= 0.97;
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();

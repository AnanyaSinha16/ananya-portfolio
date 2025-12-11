gsap.registerPlugin(ScrollTrigger);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Hero animations
gsap.from(".title", { y: 40, opacity: 0, duration: 1 });
gsap.from(".subtitle", { y: 20, opacity: 0, duration: 1, delay: 0.2 });
gsap.to(".progress-bar", { width: "90%", duration: 2 });

// Floating shapes
gsap.to(".float", {
  y: -20,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
  stagger: 0.3,
});

// Scroll animations
document.querySelectorAll(".section").forEach((section) => {
  const elements = section.querySelectorAll(".glass-box, .project-card");

  gsap.from(elements, {
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
  });
});

// Very soft particle animation
(() => {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = innerWidth);
  let h = (canvas.height = innerHeight);

  const particles = [];
  const COUNT = 30;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = random(0, w);
      this.y = random(0, h);
      this.vx = random(-0.1, 0.1);
      this.vy = random(-0.1, 0.1);
      this.size = random(1, 3);
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
    }
    draw() {
      ctx.fillStyle = "rgba(0,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  animate();
})();

// Resume Button
document.getElementById("resumeBtn").addEventListener("click", () => {
  window.open("assets/AnanyaS.pdf", "_blank");
});

// Hire Button
document.getElementById("hireBtn").addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
});

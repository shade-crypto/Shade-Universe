const projects = [
  {
    title: "Galaxy Landing",
    type: "Лендінг",
    text: "Демо-приклад лендінгу для цифрового продукту з яскравим першим екраном, перевагами та кнопкою заявки.",
    accent: "#42f2ff"
  },
  {
    title: "Nova Studio",
    type: "Студія",
    text: "Демо-приклад сайту творчої студії з портфоліо, послугами та блоком контакту.",
    accent: "#ff58d2"
  },
  {
    title: "Orbit Shop",
    type: "Магазин",
    text: "Демо-приклад інтернет-магазину з вітриною товарів, промо-блоком і кнопками покупки.",
    accent: "#ffd56a"
  },
  {
    title: "Pulse Finance",
    type: "Бізнес",
    text: "Демо-приклад корпоративного сайту для фінансової компанії з цифрами, довірою та CTA.",
    accent: "#69ffbf"
  },
  {
    title: "Cosmo Portfolio",
    type: "Портфоліо",
    text: "Демо-приклад персонального портфоліо для спеціаліста, фрилансера або креатора.",
    accent: "#9b5cff"
  },
  {
    title: "Aurora App",
    type: "SaaS",
    text: "Демо-приклад промосторінки для застосунку з функціями, тарифами та презентацією інтерфейсу.",
    accent: "#5da8ff"
  },
  {
    title: "Quantum Course",
    type: "Освіта",
    text: "Демо-приклад сайту онлайн-курсу з програмою, результатами навчання та записом.",
    accent: "#ff8a4c"
  },
  {
    title: "Stellar Cafe",
    type: "HoReCa",
    text: "Демо-приклад атмосферного сайту кафе з меню, акцією дня та контактами.",
    accent: "#e8b86d"
  },
  {
    title: "Neon Agency",
    type: "Агенція",
    text: "Демо-приклад сайту маркетингової агенції з кейсами, процесом та сильним першим екраном.",
    accent: "#ff4fd8"
  },
  {
    title: "Lunar Health",
    type: "Сервіс",
    text: "Демо-приклад сайту сервісної або медичної тематики з послугами та онлайн-записом.",
    accent: "#55f0c8"
  },
  {
    title: "Comet Event",
    type: "Івент",
    text: "Демо-приклад сторінки події з розкладом, спікерами та реєстрацією.",
    accent: "#fd5e6f"
  },
  {
    title: "Crystal Beauty",
    type: "Beauty",
    text: "Демо-приклад сайту beauty-майстра з послугами, цінами та кнопкою запису.",
    accent: "#f778ff"
  },
  {
    title: "Rocket Build",
    type: "Компанія",
    text: "Демо-приклад сайту будівельної компанії з кейсами, етапами роботи та заявкою.",
    accent: "#ffc857"
  },
  {
    title: "Deep Travel",
    type: "Travel",
    text: "Демо-приклад туристичного сайту з напрямками, пропозиціями та преміальним настроєм.",
    accent: "#35d7ff"
  },
  {
    title: "Solar Support",
    type: "Підтримка",
    text: "Демо-приклад сайту сервісної підтримки з FAQ, перевагами та швидким контактом.",
    accent: "#b6ff5d"
  }
];

window.shadeProjects = projects;

const loader = document.querySelector("#loader");
const loaderProgress = document.querySelector("#loaderProgress");
const loaderPercent = document.querySelector("#loaderPercent");
const progressBar = document.querySelector("#progressBar");
const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const toTop = document.querySelector("#toTop");
const cursorGlow = document.querySelector(".cursor-glow");
const projectList = document.querySelector("#projectsList");
const openProjects = document.querySelector("#openProjects");
const modal = document.querySelector("#projectModal");
const toast = document.querySelector("#toast");
const soundToggle = document.querySelector(".sound-toggle");
let soundEnabled = false;

function createStars(canvas, amount, speed) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const stars = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth * devicePixelRatio;
    height = canvas.height = window.innerHeight * devicePixelRatio;
    stars.length = 0;
    for (let i = 0; i < amount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 1.8 + 0.2,
        r: Math.random() * 1.8 + 0.35,
        a: Math.random() * 0.8 + 0.2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      star.y += speed * star.z * devicePixelRatio;
      star.x += 0.08 * star.z * devicePixelRatio;
      if (star.y > height) star.y = 0;
      if (star.x > width) star.x = 0;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${star.a})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = star.z > 1.4 ? "#42f2ff" : "#ffffff";
      ctx.arc(star.x, star.y, star.r * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

createStars(document.querySelector("#space"), 180, 0.18);
createStars(document.querySelector("#loaderSpace"), 120, 0.28);
startRandomComets();

let percent = 0;
const loadingTimer = setInterval(() => {
  percent += Math.floor(Math.random() * 8) + 2;
  if (percent >= 100) percent = 100;
  loaderProgress.style.width = `${percent}%`;
  loaderPercent.textContent = percent;
  if (percent === 100) {
    clearInterval(loadingTimer);
    setTimeout(() => loader.classList.add("hidden"), 550);
    showToast("Сайт готовий до запуску");
  }
}, 70);

function typeTitle() {
  const target = document.querySelector("#typingText");
  const text = "Створюю сучасні сайти";
  let index = 0;
  target.textContent = "";
  const timer = setInterval(() => {
    target.textContent += text[index];
    index++;
    if (index >= text.length) clearInterval(timer);
  }, 55);
}

setTimeout(typeTitle, 900);

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? (scrollY / max) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  toTop.classList.toggle("show", scrollY > 500);
  document.querySelectorAll(".nebula, .planet").forEach((item, index) => {
    item.style.transform = `translateY(${scrollY * (0.03 + index * 0.01)}px)`;
  });
});

menuToggle.addEventListener("click", () => header.classList.toggle("open"));

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => header.classList.remove("open"));
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    if (element.classList.contains("skill")) animateSkill(element);
    if (element.classList.contains("stat")) animateStat(element);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.35 });

document.querySelectorAll(".skill, .stat").forEach((item) => counterObserver.observe(item));

function animateSkill(card) {
  const value = Number(card.dataset.count);
  const number = card.querySelector("strong");
  const bar = card.querySelector("i");
  animateNumber(0, value, 1100, (current) => {
    number.textContent = `${current}%`;
    bar.style.width = `${current}%`;
  });
}

function animateStat(card) {
  const number = card.querySelector("strong");
  const target = Number(number.dataset.target);
  const suffix = number.dataset.suffix || "";
  animateNumber(0, target, 1400, (current) => {
    number.textContent = `${current}${suffix}`;
  });
}

function animateNumber(start, end, duration, callback) {
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    callback(Math.round(start + (end - start) * eased));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

projectList.innerHTML = projects.map((project, index) => `
  <article class="project-card glass reveal tilt-card" data-project="${index}">
    <div class="project-preview" style="filter:hue-rotate(${index * 19}deg)"></div>
    <span class="demo-badge">Демо-приклад</span>
    <h3>${project.title}</h3>
    <p>${project.text}</p>
    <div class="project-actions">
      <button class="btn secondary magnetic" type="button">Детальніше</button>
      <a class="btn primary magnetic" href="project.html?id=${index + 1}" target="_blank" rel="noreferrer">Відкрити сайт</a>
    </div>
  </article>
`).join("");

document.querySelectorAll(".project-card").forEach((card) => {
  revealObserver.observe(card);
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProject(Number(card.dataset.project));
  });
});

openProjects.addEventListener("click", () => {
  const isOpen = projectList.classList.toggle("open");
  projectList.setAttribute("aria-hidden", String(!isOpen));
  openProjects.textContent = isOpen ? "Сховати проєкти" : "Мої проєкти";
  playTone(540, 0.05);
});

function openProject(index) {
  const project = projects[index];
  document.querySelector("#modalTitle").textContent = project.title;
  document.querySelector("#modalText").textContent = `${project.text} Це демонстраційний приклад, який можна замінити реальним кейсом.`;
  document.querySelector("#modalTag").textContent = `${project.type} · демо`;
  document.querySelector("#modalPreview").style.filter = `hue-rotate(${index * 19}deg)`;
  document.querySelector("#modalLink").href = `project.html?id=${index + 1}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  playTone(720, 0.06);
}

document.querySelectorAll("[data-close-modal]").forEach((item) => {
  item.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("pointermove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;

  if (Math.random() > 0.74 && innerWidth > 680) {
    const dot = document.createElement("span");
    dot.className = "trail-dot";
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  }
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".magnetic").forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    item.style.transform = `translate(${x}px, ${y}px)`;
  });
  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

document.querySelectorAll(".btn, .small-cta, .sound-toggle").forEach((item) => {
  item.addEventListener("click", (event) => {
    const ripple = document.createElement("span");
    const rect = item.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.className = "ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    item.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
    playTone(420, 0.035);
  });
  item.addEventListener("mouseenter", () => playTone(280, 0.025));
});

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "♫" : "♪";
  showToast(soundEnabled ? "Звук увімкнено" : "Звук вимкнено");
});

function playTone(freq, duration) {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "sine";
  gain.gain.value = 0.025;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  osc.stop(ctx.currentTime + duration);
}

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function startRandomComets() {
  const isSmallScreen = matchMedia("(max-width: 680px)").matches;
  const interval = isSmallScreen ? 2600 : 1500;

  const spawn = () => {
    if (document.hidden) return;
    const comet = document.createElement("span");
    comet.className = "random-comet";
    const fromRight = Math.random() > 0.35;
    const startX = fromRight ? innerWidth + 80 : Math.random() * innerWidth;
    const startY = Math.random() * innerHeight * 0.72;
    const length = 120 + Math.random() * 230;
    const flyX = -(360 + Math.random() * 520);
    const flyY = 170 + Math.random() * 330;
    const duration = 1.2 + Math.random() * 1.4;
    comet.style.left = `${startX}px`;
    comet.style.top = `${startY}px`;
    comet.style.setProperty("--length", `${length}px`);
    comet.style.setProperty("--fly-x", `${flyX}px`);
    comet.style.setProperty("--fly-y", `${flyY}px`);
    comet.style.setProperty("--duration", `${duration}s`);
    comet.style.setProperty("--angle", `${-36 + Math.random() * 10}deg`);
    document.body.appendChild(comet);
    setTimeout(() => comet.remove(), duration * 1000 + 120);
  };

  setInterval(spawn, interval);
  setTimeout(spawn, 600);
  if (!isSmallScreen) setTimeout(spawn, 1700);
}

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav a")];
window.addEventListener("scroll", () => {
  let current = sections[0];
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 160) current = section;
  });
  if (!current) return;
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
});

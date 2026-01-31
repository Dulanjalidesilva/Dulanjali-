/* =========================
   THEME (remember)
========================= */
const themeBtn = document.getElementById("toggleTheme");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") document.body.classList.add("light");

function updateThemeIcon() {
  const isLight = document.body.classList.contains("light");
  if (themeBtn) themeBtn.textContent = isLight ? "☀️" : "🌙";
}
updateThemeIcon();

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("light") ? "light" : "dark"
    );
    updateThemeIcon();
  });
}

/* =========================
   MOBILE NAV
========================= */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
      navLinks.classList.remove("open");
    }
  });
}

/* =========================
   ACTIVE NAV (current page)
========================= */
(function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href) return;
    if (href === path) a.classList.add("active");
  });
})();

/* =========================
   TYPING TEXT (Home only)
========================= */
const typingEl = document.querySelector(".typing");
if (typingEl) {
  const text = ["Web Developer", "UI Designer", "AI Enthusiast"];
  let i = 0,
    j = 0,
    erasing = false;

  function tick() {
    const word = text[i];

    if (!erasing) {
      typingEl.textContent = word.substring(0, j++);
      if (j > word.length) {
        erasing = true;
        setTimeout(tick, 1300);
        return;
      }
    } else {
      typingEl.textContent = word.substring(0, j--);
      if (j < 0) {
        erasing = false;
        i = (i + 1) % text.length;
      }
    }
    setTimeout(tick, erasing ? 45 : 90);
  }
  tick();
}

/* =========================
   CHATBOT: Send Message
========================= */
function sendMessage() {
  const input = document.getElementById("userInput");
  const chatbox = document.getElementById("chatbox");
  if (!input || !chatbox) return;

  const raw = input.value.trim();
  const msg = raw.toLowerCase();
  if (!msg) return;

  chatbox.innerHTML += `<p><b>You:</b> ${raw}</p>`;

  let reply = "I'm Tharushi's portfolio assistant 😊";
  if (msg.includes("project")) reply = "Go to the Projects page to explore my work 🚀";
  else if (msg.includes("skill")) reply = "My skills: Web Dev, Laravel, UI/UX, and AI basics.";
  else if (msg.includes("contact")) reply = "Open the Contact page to message me 📩";
  else if (msg.includes("cv")) reply = "You can download my CV from the Home page 📄";
  else if (msg.includes("name")) reply = "My name is Dulanjali De Silva (Tharushi).";

  chatbox.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
  input.value = "";
  chatbox.scrollTop = chatbox.scrollHeight;
}

/* =========================
   CHATBOT: Toggle (FAB)
   (Click icon -> open/close)
========================= */
const chatFab = document.getElementById("chatFab");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");

function openChat() {
  if (!chatWindow) return;
  chatWindow.classList.add("open");
  chatWindow.setAttribute("aria-hidden", "false");

  // remove badge when opened
  document.querySelector(".chat-badge")?.remove();

  setTimeout(() => document.getElementById("userInput")?.focus(), 120);
}

function closeChat() {
  if (!chatWindow) return;
  chatWindow.classList.remove("open");
  chatWindow.setAttribute("aria-hidden", "true");
}

if (chatFab && chatWindow) {
  chatFab.addEventListener("click", () => {
    chatWindow.classList.contains("open") ? closeChat() : openChat();
  });
}

if (chatClose) {
  chatClose.addEventListener("click", closeChat);
}

// close when clicking outside
document.addEventListener("click", (e) => {
  if (!chatWindow || !chatFab) return;
  const clickedOutside = !chatWindow.contains(e.target) && !chatFab.contains(e.target);
  if (clickedOutside) closeChat();
});

// Esc to close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeChat();
});

// Enter key support (send message)
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.activeElement?.id === "userInput") {
    sendMessage();
  }
});

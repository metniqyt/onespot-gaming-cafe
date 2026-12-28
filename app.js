const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mainNav.classList.toggle("is-open", open);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".game-card").forEach((card) => {
      card.hidden = filter !== "all" && !card.dataset.category.split(" ").includes(filter);
    });
  });
});

const bookingForm = document.querySelector("#booking-form");
const bookingDate = document.querySelector("#booking-date");
const feedback = document.querySelector("#booking-feedback");
const draftCount = document.querySelector("#draft-count");
const storageKey = "onespot-booking-drafts";

bookingDate.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

function getDrafts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function updateDraftCount() {
  const count = getDrafts().length;
  draftCount.textContent = `${count} ${count === 1 ? "request" : "requests"}`;
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const request = Object.fromEntries(new FormData(bookingForm).entries());
  request.savedAt = new Date().toISOString();
  const drafts = getDrafts();
  drafts.push(request);
  try {
    localStorage.setItem(storageKey, JSON.stringify(drafts));
  } catch {
    feedback.textContent = "This browser could not save the draft. Please keep these details and contact the café directly.";
    return;
  }

  updateDraftCount();
  feedback.textContent = "Draft saved on this device. No slot is reserved and the café has not received this request. Please contact the café to confirm availability and rates.";
  bookingForm.reset();
  bookingDate.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
});

document.querySelector("#clear-drafts").addEventListener("click", () => {
  try {
    localStorage.removeItem(storageKey);
    updateDraftCount();
    feedback.textContent = "Saved request drafts cleared from this browser.";
  } catch {
    feedback.textContent = "This browser did not allow the saved drafts to be cleared.";
  }
});

updateDraftCount();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const assistantLauncher = document.querySelector("#assistant-launcher");
const assistantPanel = document.querySelector("#assistant-panel");
const assistantClose = document.querySelector("#assistant-close");
const assistantMessages = document.querySelector("#assistant-messages");

function setAssistantOpen(open) {
  assistantLauncher.setAttribute("aria-expanded", String(open));
  assistantPanel.setAttribute("aria-hidden", String(!open));
  assistantPanel.classList.toggle("is-open", open);
  if (open) document.querySelector("#assistant-input").focus();
}

assistantLauncher.addEventListener("click", () => {
  setAssistantOpen(assistantLauncher.getAttribute("aria-expanded") !== "true");
});
assistantClose.addEventListener("click", () => setAssistantOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && assistantPanel.classList.contains("is-open")) {
    setAssistantOpen(false);
    assistantLauncher.focus();
  }
});

function getAssistantAnswer(question) {
  const text = question.toLowerCase();
  if (/rate|price|cost|offer|discount|student/.test(text)) {
    return "The café hasn’t confirmed rates or current offers for this site yet, so I don’t want to guess. Please ask the café directly. Check the Offers section for the latest published details.";
  }
  if (/game|play|console|pc|mobile|available|inventory|platform/.test(text)) {
    return "Game titles shown on the site are suggestions, not confirmed inventory. Availability can change—please check with the café before visiting. You can browse the Games section or save a session request.";
  }
  if (/book|booking|slot|session|reserve|availability/.test(text)) {
    return "Use the session form to save a request draft in this browser. It is not sent to the café and does not reserve a slot. Contact the café to confirm your visit.";
  }
  if (/tournament|esport|scrim|register|competition|leaderboard/.test(text)) {
    return "No tournament or scrim dates, rules, or prices have been confirmed yet. Check the Esports Arena section or ask the café for updates. No paid registration is currently open.";
  }
  if (/where|location|address|direction|map/.test(text)) {
    return "ONESpot Gaming Cafe is in Gandhi Market, Sagarpur, New Delhi, India. Use the Get directions button in Contact Us to open Google Maps.";
  }
  if (/login|account|google|facebook|password|reward|minute/.test(text)) {
    return "Account sign-in and free-minute rewards are not connected yet. This site does not offer Google or Facebook login until official authentication is configured.";
  }
  if (/hour|open|close|today/.test(text)) {
    return "Today’s opening hours haven’t been provided for the site. Please check directly with the café before setting out.";
  }
  if (/hello|hi\b|hey|welcome/.test(text)) {
    return "Hey Gamer! 🎮 What are you planning to play? I can help with games, rates, booking requests, event updates, and directions.";
  }
  return "I can help with games, rates and offers, booking requests, events, account setup, or directions. I only use confirmed information on this page—please ask the café directly for current availability and prices.";
}

function addMessage(text, kind, note = "") {
  const message = document.createElement("div");
  message.className = `chat-message ${kind}-message`;
  message.textContent = text;
  if (note) {
    const small = document.createElement("small");
    small.textContent = note;
    message.append(small);
  }
  assistantMessages.append(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function sendAssistantQuestion(question) {
  const trimmed = question.trim();
  if (!trimmed) return;
  addMessage(trimmed, "user");
  addMessage(getAssistantAnswer(trimmed), "assistant");
}

document.querySelector("#assistant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#assistant-input");
  sendAssistantQuestion(input.value);
  input.value = "";
});
document.querySelectorAll(".quick-prompts button").forEach((button) => {
  button.addEventListener("click", () => sendAssistantQuestion(button.dataset.question));
});

document.querySelectorAll('a[href="#contact"]').forEach((link) => {
  link.addEventListener("click", () => {
    const contactCopy = document.querySelector(".contact-copy");
    contactCopy.setAttribute("tabindex", "-1");
    window.setTimeout(() => contactCopy.focus({ preventScroll: true }), 350);
  });
});

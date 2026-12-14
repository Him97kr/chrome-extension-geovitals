// geopilot-chat.js — GeoPilot chat view in the GeoVitals side panel.
// The popup is a pure view: the background service worker streams the reply
// and keeps the conversation in chrome.storage.session.
import { renderMarkdown } from "./geopilot-md";

const $ = (id) => document.getElementById(id);

export function initGeoPilot() {
  const chatView = $("chatView");
  if (!chatView) return;

  const msgs = $("gpMsgs");
  const form = $("gpForm");
  const input = $("gpInput");
  const sendBtn = $("gpSend");
  const stopBtn = $("gpStop");
  const statusEl = $("gpStatus");
  const modeBtns = Array.from(chatView.querySelectorAll("[data-mode]"));

  let port = null;
  let mode = "auto";
  let chat = { messages: [], pending: false, status: "" };
  let hints = [];
  let pins = [];
  const pinsEl = $("gpPins");

  function ensurePort() {
    if (port) return port;
    port = chrome.runtime.connect({ name: "geopilot" });
    port.onMessage.addListener((m) => {
      if (m.type === "state") { chat = m.chat; render(); }
    });
    port.onDisconnect.addListener(() => { port = null; });
    return port;
  }
  const post = (m) => { try { ensurePort().postMessage(m); } catch (_) { port = null; ensurePort().postMessage(m); } };

  function loadHints() {
    chrome.storage.sync.get(["lastCountry", "baseCountryName"], (s) => {
      const c = s.lastCountry && s.lastCountry.countryName;
      hints = c
        ? [`Plan a 5-day trip to ${c}`, `Any recent WHO outbreak news for ${c}?`, `Health snapshot of ${c}`]
        : ["Plan a 7-day trip to Japan", "Which countries have active outbreaks?", "Compare India and China"];
      if (c && s.baseCountryName) hints.unshift(`Visa and travel tips for ${s.baseCountryName} passport holders visiting ${c}`);
      hints = hints.slice(0, 3);
      render();
    });
  }

  function renderPins() {
    pinsEl.textContent = "";
    pinsEl.hidden = !pins.length;
    if (!pins.length) return;
    const label = document.createElement("span");
    label.textContent = "Pinned:";
    pinsEl.appendChild(label);
    pins.forEach((name) => {
      const chip = document.createElement("span");
      chip.className = "gp-pin";
      chip.appendChild(document.createTextNode(name));
      const x = document.createElement("button");
      x.type = "button";
      x.setAttribute("aria-label", `Unpin ${name}`);
      x.textContent = "✕";
      x.addEventListener("click", () => chrome.storage.local.set({ gpPins: pins.filter((p) => p !== name) }));
      chip.appendChild(x);
      pinsEl.appendChild(chip);
    });
    if (pins.length >= 2) {
      const cmp = document.createElement("button");
      cmp.type = "button";
      cmp.className = "gp-btn";
      cmp.textContent = `Compare ${pins.length}`;
      cmp.disabled = !!chat.pending;
      cmp.addEventListener("click", () =>
        send(`Compare ${pins.join(", ")} for a traveller: health and outbreak risk, entry requirements, and key facts. Finish with a short recommendation.`, "trip")
      );
      pinsEl.appendChild(cmp);
    }
  }

  function render() {
    renderPins();
    const nearBottom = msgs.scrollHeight - msgs.scrollTop - msgs.clientHeight < 60;
    msgs.textContent = "";

    if (!chat.messages.length) {
      const intro = document.createElement("p");
      intro.className = "gp-intro";
      intro.textContent = "Ask about trips, world health, outbreaks, or statistical data.";
      msgs.appendChild(intro);
      hints.forEach((h) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "gp-chip";
        b.textContent = h;
        b.addEventListener("click", () => send(h));
        msgs.appendChild(b);
      });
    }

    chat.messages.forEach((m) => {
      const d = document.createElement("div");
      if (m.role === "user") {
        d.className = "gp-msg gp-user";
        d.textContent = m.text;
      } else {
        d.className = "gp-msg gp-bot";
        if (m.text) renderMarkdown(m.text, d);
        if (m.stopped) { const s = document.createElement("p"); s.className = "gp-note"; s.textContent = "Stopped."; d.appendChild(s); }
        if (m.error) { const e = document.createElement("p"); e.className = "gp-err"; e.textContent = m.error; d.appendChild(e); }
        if (!m.text && !m.error && !m.stopped) d.hidden = true;
      }
      msgs.appendChild(d);
    });

    statusEl.textContent = chat.pending ? chat.status || "Working…" : "";
    sendBtn.hidden = !!chat.pending;
    stopBtn.hidden = !chat.pending;
    $("gpReset").disabled = !chat.messages.length;
    if (nearBottom || chat.pending) msgs.scrollTop = msgs.scrollHeight;
  }

  function send(text, modeOverride) {
    const message = (text != null ? text : input.value).trim();
    if (!message || chat.pending) return;
    input.value = "";
    post({ type: "send", message, mode: modeOverride || mode });
  }

  $("gpReset").addEventListener("click", () => post({ type: "reset" }));
  stopBtn.addEventListener("click", () => post({ type: "stop" }));
  form.addEventListener("submit", (e) => { e.preventDefault(); send(); });
  modeBtns.forEach((b) =>
    b.addEventListener("click", () => {
      mode = b.dataset.mode;
      modeBtns.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
    })
  );

  chrome.storage.local.get("gpPins", (r) => { pins = Array.isArray(r.gpPins) ? r.gpPins : []; render(); });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.gpPins) { pins = changes.gpPins.newValue || []; renderPins(); }
    if (area === "sync" && (changes.lastCountry || changes.baseCountryName)) loadHints();
  });

  // The panel can be opened while a reply is already streaming — pick up the live state.
  loadHints();
  post({ type: "sync" });
  input.focus();
}
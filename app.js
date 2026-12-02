// Margaret's Phone — clickable prototype for a UX/UI class.
// All data below is made up. Calls, messages and sharing are simulated.

// ---------- Sample data ----------
const family = [
  { id: "susan",   name: "Susan",   rel: "Your daughter",       color: "#1e7d3a" },
  { id: "michael", name: "Michael", rel: "Your son",            color: "#1f5fae" },
  { id: "emma",    name: "Emma",    rel: "Your granddaughter",  color: "#8a3fb0" },
  { id: "jack",    name: "Jack",    rel: "Your grandson",       color: "#c2571a" },
];

const photos = [
  { id: 1, emoji: "🎓", caption: "Emma's graduation",    bg: "linear-gradient(135deg,#ffe29a,#ffa99f)" },
  { id: 2, emoji: "🏖️", caption: "Beach trip",           bg: "linear-gradient(135deg,#a1e3ff,#ffe8b0)" },
  { id: 3, emoji: "🌹", caption: "Roses in the garden",  bg: "linear-gradient(135deg,#ffc3c3,#c8f2c0)" },
  { id: 4, emoji: "🦃", caption: "Thanksgiving dinner",  bg: "linear-gradient(135deg,#f6d0a0,#e0a46a)" },
  { id: 5, emoji: "⚽", caption: "Jack's soccer game",   bg: "linear-gradient(135deg,#b9f0b0,#7fd1ff)" },
  { id: 6, emoji: "🌅", caption: "Sunset at the lake",   bg: "linear-gradient(135deg,#ffb38a,#9b7bd8)" },
];

// Days from today, so the calendar always looks current.
const events = [
  { day: 0, time: "10:00 AM", what: "Doctor appointment",       where: "Dr. Patel's office" },
  { day: 0, time: "3:00 PM",  what: "Susan is coming to visit", where: "At home" },
  { day: 1, time: "9:00 AM",  what: "Take blood pressure pill", where: "Morning medicine" },
  { day: 2, time: "1:00 PM",  what: "Lunch with Emma",          where: "Rosie's Diner" },
  { day: 4, time: "11:00 AM", what: "Church",                   where: "St. Mark's" },
  { day: 6, time: "6:00 PM",  what: "Jack's birthday dinner",   where: "Michael's house" },
];

const conversations = {
  susan: { unread: true, messages: [
    { from: "them", text: "Hi Mom! I'll be over at 3 today. Do you need anything from the store?", time: "8:12 AM" },
  ]},
  emma: { unread: true, messages: [
    { from: "them", text: "Grandma, look! I passed my driving test! 🚗", time: "Yesterday" },
    { from: "them", text: "I'll drive you to lunch this week ❤️", time: "Yesterday" },
  ]},
  michael: { unread: false, messages: [
    { from: "them", text: "Don't forget Jack's birthday dinner on Tuesday.", time: "Monday" },
    { from: "me", text: "I won't forget. Love you.", time: "Monday" },
  ]},
  jack: { unread: false, messages: [
    { from: "them", text: "Thanks for the card Grandma!", time: "Last week" },
  ]},
};

const quickReplies = ["Love you too! ❤️", "Yes, please", "No, thank you", "Please call me"];

// ---------- Helpers ----------
const app = document.getElementById("app");
const topbar = document.getElementById("topbar");
const screenTitle = document.getElementById("screenTitle");
const toastEl = document.getElementById("toast");

const person = id => family.find(f => f.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const avatar = p => `<div class="avatar" style="background:${p.color}" aria-hidden="true">${p.name[0]}</div>`;
const unreadCount = () => Object.values(conversations).filter(c => c.unread).length;

function go(hash) { location.hash = hash; }

let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), 3500);
}

function speak(text) {
  if (!("speechSynthesis" in window)) { toast("Reading aloud isn't available on this device."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.85; // a little slower than normal
  speechSynthesis.speak(u);
}

function dayLabel(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const date = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  if (offset === 0) return `Today — ${date}`;
  if (offset === 1) return `Tomorrow — ${date}`;
  return date;
}

function render(title, html) {
  topbar.hidden = !title;
  screenTitle.textContent = title || "";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  app.focus();
}

// ---------- Screens ----------
function homeScreen() {
  const now = new Date();
  const h = now.getHours();
  const part = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  const n = unreadCount();
  const bigText = document.body.classList.contains("big-text");
  render(null, `
    <section class="greeting">
      <h1>${part}, Margaret</h1>
      <p class="now">${now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
        · ${now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</p>
    </section>
    <nav class="tiles" aria-label="Main menu">
      <button class="tile t-call" data-go="#call"><span class="icon" aria-hidden="true">📞</span>Call Family</button>
      <button class="tile t-calendar" data-go="#calendar"><span class="icon" aria-hidden="true">📅</span>My Calendar</button>
      <button class="tile t-messages" data-go="#messages"><span class="icon" aria-hidden="true">💬</span>Messages
        ${n ? `<span class="badge">${n} new</span>` : ""}</button>
      <button class="tile t-photos" data-go="#photos"><span class="icon" aria-hidden="true">🖼️</span>Photos</button>
    </nav>
    <div class="home-extras">
      <button class="wide-btn" id="textSize" aria-pressed="${bigText}">🔎 ${bigText ? "Normal size text" : "Make text bigger"}</button>
      <button class="wide-btn" id="help">🆘 I need help — call Susan</button>
    </div>
  `);
  document.getElementById("textSize").onclick = () => {
    document.body.classList.toggle("big-text");
    try { localStorage.setItem("bigText", document.body.classList.contains("big-text")); } catch (e) {}
    homeScreen();
  };
  document.getElementById("help").onclick = () => go("#call/susan");
}

function callListScreen() {
  render("Call Family", `
    <p class="hint">Tap the green button to call.</p>
    <ul class="list">
      ${family.map(p => `
        <li class="card contact">
          ${avatar(p)}
          <div class="who"><div class="name">${p.name}</div><div class="rel">${p.rel}</div></div>
          <button class="call-btn" data-go="#call/${p.id}" aria-label="Call ${p.name}">📞 Call</button>
        </li>`).join("")}
    </ul>
  `);
}

function callConfirmScreen(p) {
  render("Call Family", `
    <div class="center-screen">
      ${avatar(p)}
      <h2>Call ${p.name}?</h2>
      <p class="hint">${p.rel}</p>
      <div class="stack">
        <button class="big-yes" data-go="#calling/${p.id}">📞 Yes, call ${p.name}</button>
        <button class="big-no" data-go="#call">No, go back</button>
      </div>
    </div>
  `);
}

let callTimer;
function callingScreen(p) {
  let secs = 0;
  render("On a call", `
    <div class="center-screen">
      <div class="pulse" style="border-radius:50%;width:140px;margin:0 auto 18px">${avatar(p)}</div>
      <h2>${p.name}</h2>
      <p class="hint" id="callStatus" aria-live="polite">Calling…</p>
      <div class="stack">
        <button class="end-call" id="endCall">⛔ End call</button>
      </div>
    </div>
  `);
  const status = document.getElementById("callStatus");
  clearInterval(callTimer);
  callTimer = setInterval(() => {
    secs++;
    if (secs < 3) return;
    const t = secs - 3;
    status.textContent = `Talking — ${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  }, 1000);
  document.getElementById("endCall").onclick = () => {
    clearInterval(callTimer);
    toast(`Call with ${p.name} ended.`);
    go("#home");
  };
}

function calendarScreen() {
  const days = [...new Set(events.map(e => e.day))].sort((a, b) => a - b);
  if (!days.includes(0)) days.unshift(0);
  render("My Calendar", `
    <p class="hint">Here is what's coming up this week.</p>
    ${days.map(d => {
      const list = events.filter(e => e.day === d);
      return `
        <h2 class="day-heading">${dayLabel(d)}</h2>
        ${list.length ? `<ul class="list">${list.map(e => `
          <li class="card event ${d === 0 ? "today" : ""}">
            <div class="time">${e.time}</div>
            <div><div class="what">${e.what}</div><div class="where">${e.where}</div></div>
          </li>`).join("")}</ul>` : `<p class="nothing">Nothing planned.</p>`}`;
    }).join("")}
    <div class="stack"><button class="read-aloud" id="readDay" style="background:var(--calendar)">🔊 Read today's plans out loud</button></div>
  `);
  document.getElementById("readDay").onclick = () => {
    const today = events.filter(e => e.day === 0);
    speak(today.length
      ? "Today you have: " + today.map(e => `${e.what} at ${e.time}`).join(". Then, ") + "."
      : "You have nothing planned today.");
  };
}

function messagesListScreen() {
  const order = Object.keys(conversations).sort((a, b) => conversations[b].unread - conversations[a].unread);
  render("Messages", `
    <p class="hint">Tap a name to read their messages.</p>
    <ul class="list">
      ${order.map(id => {
        const p = person(id), c = conversations[id];
        const last = c.messages[c.messages.length - 1];
        return `<li><button class="convo ${c.unread ? "unread" : ""}" data-go="#messages/${id}">
          ${avatar(p)}
          <span class="who" style="flex:1;min-width:0">
            <span class="name" style="font-weight:800;display:block">${p.name} ${c.unread ? '<span class="new">New</span>' : ""}</span>
            <span class="preview">${last.photo ? "📷 Photo" : esc(last.text)}</span>
          </span></button></li>`;
      }).join("")}
    </ul>
  `);
}

function conversationScreen(p) {
  const c = conversations[p.id];
  c.unread = false;
  const bubble = m => {
    const ph = m.photo && photos.find(x => x.id === m.photo);
    return `<div class="bubble ${m.from}">
      ${esc(m.text)}
      ${ph ? `<div class="msg-photo photo-art" style="background:${ph.bg}" role="img" aria-label="${ph.caption}">${ph.emoji}</div>` : ""}
      <span class="meta">${m.from === "me" ? "You" : p.name} · ${m.time}</span></div>`;
  };
  render(`Messages from ${p.name}`, `
    <button class="read-aloud" id="readMsgs">🔊 Read ${p.name}'s messages out loud</button>
    <div class="bubbles" aria-live="polite">${c.messages.map(bubble).join("")}</div>
    <h2 class="reply-title">Tap to send a reply:</h2>
    <div class="quick-replies">
      ${quickReplies.map((r, i) => `<button data-reply="${i}">${r}</button>`).join("")}
      <button data-go="#call/${p.id}" style="border-color:var(--call)">📞 Call ${p.name} instead</button>
    </div>
  `);
  document.getElementById("readMsgs").onclick = () => {
    const theirs = c.messages.filter(m => m.from === "them").map(m => m.text.replace(/\p{Extended_Pictographic}/gu, ""));
    speak(`${p.name} says: ` + theirs.join(". "));
  };
  app.querySelectorAll("[data-reply]").forEach(b => b.onclick = () => {
    c.messages.push({ from: "me", text: quickReplies[b.dataset.reply], time: "Just now" });
    toast(`Sent to ${p.name} ✓`);
    conversationScreen(p);
  });
}

function photosScreen() {
  render("Photos", `
    <p class="hint">Tap a photo to see it bigger or share it.</p>
    <div class="photo-grid">
      ${photos.map(ph => `
        <button class="photo-tile" data-go="#photos/${ph.id}">
          <span class="photo-art" style="background:${ph.bg}" aria-hidden="true">${ph.emoji}</span>
          <span class="caption">${ph.caption}</span>
        </button>`).join("")}
    </div>
  `);
}

function photoScreen(ph) {
  render("Photos", `
    <div class="photo-big">
      <div class="photo-art" style="background:${ph.bg}" role="img" aria-label="${ph.caption}">${ph.emoji}</div>
      <p class="caption">${ph.caption}</p>
      <button class="share-btn" data-go="#share/${ph.id}">📤 Share this photo</button>
      <div class="stack" style="margin-top:14px"><button class="big-no" data-go="#photos">See all photos</button></div>
    </div>
  `);
}

function shareScreen(ph) {
  render("Share photo", `
    <p class="hint">Who should get "${ph.caption}"?</p>
    <ul class="list">
      ${family.map(p => `
        <li class="card contact">
          ${avatar(p)}
          <div class="who"><div class="name">${p.name}</div><div class="rel">${p.rel}</div></div>
          <button class="call-btn" style="background:var(--photos)" data-send="${p.id}" aria-label="Send to ${p.name}">Send</button>
        </li>`).join("")}
    </ul>
    <div class="stack"><button class="big-no" data-go="#photos/${ph.id}">Cancel</button></div>
  `);
  app.querySelectorAll("[data-send]").forEach(b => b.onclick = () => {
    const p = person(b.dataset.send);
    conversations[p.id].messages.push({ from: "me", text: "", photo: ph.id, time: "Just now" });
    toast(`Photo sent to ${p.name} ✓`);
    go("#photos");
  });
}

// ---------- Router ----------
function route() {
  clearInterval(callTimer);
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const [screen, arg] = location.hash.slice(1).split("/");
  const p = arg && person(arg);
  const ph = arg && photos.find(x => String(x.id) === arg);
  switch (screen) {
    case "call":     return p ? callConfirmScreen(p) : callListScreen();
    case "calling":  return p ? callingScreen(p) : callListScreen();
    case "calendar": return calendarScreen();
    case "messages": return p ? conversationScreen(p) : messagesListScreen();
    case "photos":   return ph ? photoScreen(ph) : photosScreen();
    case "share":    return ph ? shareScreen(ph) : photosScreen();
    default:         return homeScreen();
  }
}

// Any button with data-go navigates.
app.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (b) go(b.dataset.go);
});
document.getElementById("homeBtn").onclick = () => go("#home");

try { if (localStorage.getItem("bigText") === "true") document.body.classList.add("big-text"); } catch (e) {}
window.addEventListener("hashchange", route);
route();

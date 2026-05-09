// ============================
// FETCH RANDOM QUOTES API
// ============================
const quoteEl  = document.getElementById("quote");
const authorEl = document.getElementById("author");

async function getQuote() {
  quoteEl.innerText  = "Loading...";
  authorEl.innerText = "— Please wait...";
  try {
    const res  = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();
    quoteEl.innerText  = `"${data.quote}"`;
    authorEl.innerText = `— ${data.author}`;
  } catch {
    quoteEl.innerText  = '"Stay focused and keep improving every single day."';
    authorEl.innerText = "— JamFokus";
  }
}
getQuote();

// ============================
// POMODORO TIMER
// ============================
const timerEl      = document.getElementById("timer");
const modeText     = document.getElementById("mode");
const sessionBadge = document.getElementById("sessionBadge");
const sessionCount = document.getElementById("sessionCount");
const progressRing = document.getElementById("progress-ring");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const CIRCUMFERENCE = 741.4;

let selectedMinutes = 25;
let currentMode     = "Focus";
let timeLeft        = selectedMinutes * 60;
let totalTime       = selectedMinutes * 60;
let interval        = null;
let sessionNum      = 1;

function updateRing() {
  const offset = CIRCUMFERENCE * (1 - timeLeft / totalTime);
  progressRing.style.strokeDashoffset = offset;
}

function updateTimer() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  timerEl.innerText = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  updateRing();
}

function setBadge(state) {
  const styles = {
    running: { bg:"rgba(231,76,60,0.1)", color:"#E74C3C", border:"rgba(231,76,60,0.3)", label:"Running" },
    paused:  { bg:"rgba(234,179,8,0.1)",  color:"#b45309",  border:"rgba(234,179,8,0.3)",  label:"Paused"  },
    ready:   { bg:"#d4edda",              color:"#27AE60",  border:"#b2d8bc",              label:"Ready"   },
    done:    { bg:"rgba(39,174,96,0.1)",  color:"#27AE60",  border:"rgba(39,174,96,0.3)",  label:"Done!"   },
  };
  const s = styles[state] || styles.ready;
  sessionBadge.style.background   = s.bg;
  sessionBadge.style.color        = s.color;
  sessionBadge.style.borderColor  = s.border;
  sessionBadge.innerText          = s.label;
}

const ringColors = {
  "Focus":       "#E74C3C",
  "Short Break": "#27AE60",
  "Long Break":  "#3b82f6",
};

function startTimer() {
  if (interval) return;
  setBadge("running");
  interval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimer();
    } else {
      clearInterval(interval);
      interval = null;
      setBadge("done");
      showFinishModal();
    }
  }, 1000);
}

function pauseTimer() {
  if (!interval) return;
  clearInterval(interval);
  interval = null;
  setBadge("paused");
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  timeLeft  = selectedMinutes * 60;
  totalTime = selectedMinutes * 60;
  updateTimer();
  setBadge("ready");
}

function setMode(mode, minutes) {
  // Reset all mode buttons
  document.getElementById("btnFocus").style.cssText =
    "background:#E74C3C; color:#fff;";
  document.getElementById("btnShort").style.cssText =
    "background:#d4edda; color:#27AE60; border:1px solid #b2d8bc;";
  document.getElementById("btnLong").style.cssText =
    "background:#e8f0fe; color:#3b82f6; border:1px solid #bfdbfe;";

  // Highlight active button
  if (mode === "Focus") {
    document.getElementById("btnFocus").style.cssText =
      "background:#C0392B; color:#fff; box-shadow:0 4px 12px rgba(192,57,43,0.3);";
  } else if (mode === "Short Break") {
    document.getElementById("btnShort").style.cssText =
      "background:#27AE60; color:#fff; box-shadow:0 4px 12px rgba(39,174,96,0.3);";
  } else {
    document.getElementById("btnLong").style.cssText =
      "background:#3b82f6; color:#fff; box-shadow:0 4px 12px rgba(59,130,246,0.3);";
  }

  progressRing.style.stroke = ringColors[mode] || "#E74C3C";
  currentMode     = mode;
  selectedMinutes = minutes;
  modeText.innerText = mode;
  clearInterval(interval);
  interval  = null;
  timeLeft  = minutes * 60;
  totalTime = minutes * 60;
  updateTimer();
  setBadge("ready");
}

// FINISH MODAL
const finishModal    = document.getElementById("finishModal");
const finishEmoji    = document.getElementById("finishEmoji");
const finishTitle    = document.getElementById("finishTitle");
const finishMsg      = document.getElementById("finishMsg");
const closeFinishBtn = document.getElementById("closeFinishBtn");

const finishContent = {
  "Focus":       { emoji:"🎉", title:"Session Done!",  msg:"Great work! Time for a short break — you've earned it." },
  "Short Break": { emoji:"🍅", title:"Break's Over!",  msg:"Ready to dive back in? Start your next focus session." },
  "Long Break":  { emoji:"🔥", title:"Recharged!",     msg:"Welcome back! Time to crush the next round." },
};

function showFinishModal() {
  const c = finishContent[currentMode] || finishContent["Focus"];
  finishEmoji.innerText = c.emoji;
  finishTitle.innerText = c.title;
  finishMsg.innerText   = c.msg;
  finishModal.style.display = "flex";
  if (currentMode === "Focus") {
    sessionNum++;
    sessionCount.innerText = `Session #${sessionNum}`;
  }
}

closeFinishBtn.addEventListener("click", () => finishModal.style.display = "none");
finishModal.addEventListener("click", (e) => { if (e.target === finishModal) finishModal.style.display = "none"; });

// INFO MODAL
const modal         = document.getElementById("modal");
const openModalBtn  = document.getElementById("openModalBtn");
const openModalBtn2 = document.getElementById("openModalBtn2");
const closeModalBtn = document.getElementById("closeModalBtn");

openModalBtn.addEventListener("click",  () => modal.style.display = "flex");
openModalBtn2.addEventListener("click", () => modal.style.display = "flex");
closeModalBtn.addEventListener("click", () => modal.style.display = "none");
modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

// CONTROLS
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// INIT
updateTimer();
// 하루 10분 몸풀기 로직 (2026-12-07)
(() => {
  const THEME_KEY = "cooking.theme"; const DAYS_KEY = "body.days";
  const ROUTINES = [
    { id: "golf", label: "⛳ 골프 전 워밍업", moves: [{ name: "목·어깨 좌우 회전 & 원 그리기", sec: 90, guide: "양발을 어깨너비로 두고 목과 어깨 힘을 뺀 채 천천히 원을 그리며 굳은 관절을 풉니다." }, { name: "클럽(또는 막대) 흉추 회전 스트레칭", sec: 120, guide: "골반은 정면을 유지한 채 상체만 좌우로 천천히 회전하며 백스윙·팔로스루 가동 범위를 넓힙니다." }, { name: "고관절 힌지 & 햄스트링 풀기", sec: 120, guide: "어드레스 자세를 만들듯 엉덩이를 뒤로 빼며 허리를 곧게 편 상태로 햄스트링 긴장을 풉니다." }, { name: "손목·전완 가볍게 털기", sec: 90, guide: "양팔을 앞으로 뻗어 손목을 부드럽게 꺾고 흔들며 그립 긴장을 덜어냅니다." }] },
    { id: "back", label: "🪑 허리 이완 루틴", moves: [{ name: "고양이-소 자세 (캐츠앤카우)", sec: 120, guide: "네 발 엎드린 자세에서 숨을 내쉬며 등을 둥글게 말았다가, 들이쉬며 복부를 낮춥니다." }, { name: "누워서 무릎 좌우 기울이기", sec: 120, guide: "천장을 보고 누워 무릎을 세운 뒤 양 무릎을 한쪽으로 천천히 기울여 허리 옆선을 늘립니다." }, { name: "장요근 런지 스트레칭", sec: 120, guide: "한쪽 발을 앞으로 내딛고 골반 앞쪽이 당기는 느낌으로 상체를 살짝 세워 유지합니다." }] },
    { id: "neck", label: "💻 목·어깨 풀기", moves: [{ name: "사선 목 스트레칭 (좌·우)", sec: 120, guide: "턱을 살짝 당긴 상태에서 시선을 대각선 아래로 향하며 뒷목과 승모근을 늘립니다." }, { name: "가슴 열기 & 날개뼈 모으기", sec: 120, guide: "양손을 등 뒤에서 깍지 끼거나 팔꿈치를 뒤로 당겨 굽은 어깨와 가슴 앞쪽을 엽니다." }, { name: "어깨 으쓱 후 툭 떨어뜨리기", sec: 90, guide: "숨을 들이쉬며 어깨를 귀 쪽으로 올렸다가, 내쉬며 한 번에 힘을 빼 떨어뜨립니다." }] },
    { id: "sleep", label: "🌙 잠들기 전 이완", moves: [{ name: "4초 들숨 · 6초 날숨 복식호흡", sec: 180, guide: "조용히 누워 코로 4초 들이쉬고 입술을 살짝 오므려 6초간 길게 내쉬며 신경을 가라앉힙니다." }, { name: "전신 5초 긴장 후 풀기", sec: 150, guide: "발끝부터 머리까지 순서대로 5초간 힘을 준 뒤 10초간 완전히 힘을 빼는 과정을 반복합니다." }] }
  ];
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const todayStr = () => ymd(new Date());
  let daysMap = {}; try { daysMap = JSON.parse(localStorage.getItem(DAYS_KEY) || "{}"); } catch {}
  const markToday = () => { daysMap[todayStr()] = 1; try { localStorage.setItem(DAYS_KEY, JSON.stringify(daysMap)); } catch {} };
  const calcStreak = () => { let n = 0; const d = new Date(); if (!daysMap[todayStr()]) d.setDate(d.getDate() - 1); for (;;) { const k = ymd(d); if (!daysMap[k]) break; n++; d.setDate(d.getDate() - 1); } return n; };
  function chime() { try { const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return; const ctx = new Ctx(); const osc = ctx.createOscillator(); const gain = ctx.createGain(); osc.type = "sine"; osc.frequency.value = 784; gain.gain.setValueAtTime(0.001, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.03); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45); osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.48); } catch {} }
  let rIdx = 0; let mIdx = 0; let remain = ROUTINES[0].moves[0].sec; let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  const fmtClock = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = t => { if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); const dark = t === "dark" || (!t && window.matchMedia?.("(prefers-color-scheme: dark)").matches); if (themeBtn) themeBtn.textContent = dark ? "☀️" : "🌙"; };
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}
  themeBtn?.addEventListener("click", () => { const cur = document.documentElement.getAttribute("data-theme"); const dark = cur === "dark" || (!cur && window.matchMedia?.("(prefers-color-scheme: dark)").matches); const next = dark ? "light" : "dark"; try { localStorage.setItem(THEME_KEY, next); } catch {} applyTheme(next); });
  function render() {
    const r = ROUTINES[rIdx]; const mv = r.moves[mIdx]; const totalSec = r.moves.reduce((a, b) => a + b.sec, 0);
    document.getElementById("streakVal").textContent = `${calcStreak()}일`;
    document.getElementById("routineTabs").innerHTML = ROUTINES.map((item, i) => `<button type="button" data-r="${i}" aria-pressed="${i === rIdx}">${item.label}</button>`).join("");
    document.getElementById("stepBadge").textContent = `동작 ${mIdx + 1} / ${r.moves.length}`;
    document.getElementById("routineTotal").textContent = `루틴 약 ${Math.round(totalSec / 60)}분`;
    document.getElementById("moveTitle").textContent = mv.name;
    document.getElementById("moveGuide").textContent = mv.guide;
    document.getElementById("clockDisplay").textContent = fmtClock(remain);
    document.getElementById("startBtn").textContent = timer ? "⏸ 일시정지" : "▶ 시작";
    document.getElementById("moveList").innerHTML = r.moves.map((item, idx) => `<li class="${idx === mIdx ? "active" : ""}" data-m="${idx}"><span>${idx + 1}. ${item.name}</span><small>${fmtClock(item.sec)}</small></li>`).join("");
  }
  document.getElementById("routineTabs")?.addEventListener("click", e => { const b = e.target.closest("[data-r]"); if (!b) return; stop(); rIdx = Number(b.dataset.r); mIdx = 0; remain = ROUTINES[rIdx].moves[0].sec; render(); });
  document.getElementById("moveList")?.addEventListener("click", e => { const li = e.target.closest("[data-m]"); if (!li) return; stop(); mIdx = Number(li.dataset.m); remain = ROUTINES[rIdx].moves[mIdx].sec; render(); });
  document.getElementById("startBtn")?.addEventListener("click", () => { if (timer) { stop(); render(); return; } markToday(); timer = setInterval(() => { remain = Math.max(0, remain - 1); document.getElementById("clockDisplay").textContent = fmtClock(remain); if (remain === 0) { stop(); chime(); markToday(); render(); } }, 1000); render(); });
  document.getElementById("resetBtn")?.addEventListener("click", () => { stop(); remain = ROUTINES[rIdx].moves[mIdx].sec; render(); });
  document.getElementById("nextBtn")?.addEventListener("click", () => { stop(); const moves = ROUTINES[rIdx].moves; mIdx = (mIdx + 1) % moves.length; remain = moves[mIdx].sec; render(); });
  render();
})();

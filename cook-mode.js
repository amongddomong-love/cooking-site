// 주방 실전 쿠킹 모드 (2026-12-07) — 기존 app.js 수정 없이 독립 동작
(() => {
  const detailDlg = document.getElementById("detail");
  const detailBody = document.getElementById("detailBody");
  if (!detailDlg || !detailBody) return;

  const cookDlg = document.createElement("dialog");
  cookDlg.id = "cookModeDlg";
  cookDlg.className = "cook-mode";
  cookDlg.setAttribute("aria-label", "쿠킹 모드");
  document.body.appendChild(cookDlg);

  let currentRecipe = null;
  let stepIdx = 0;
  let showIng = false;
  let wakeLock = null;
  let timerId = null;
  let remainSec = 0;
  let timerRunning = false;

  const escapeHtml = s =>
    String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    if (m >= 60) {
      return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function playChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [880, 1108.73, 1318.51].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.16;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.22, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    } catch {}
  }

  async function requestWakeLock() {
    if (!("wakeLock" in navigator)) return false;
    try {
      wakeLock = await navigator.wakeLock.request("screen");
      return true;
    } catch {
      return false;
    }
  }
  function releaseWakeLock() {
    if (wakeLock) {
      wakeLock.release().catch(() => {});
      wakeLock = null;
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && cookDlg.open) requestWakeLock();
  });

  function stopTimer() {
    clearInterval(timerId);
    timerId = null;
    timerRunning = false;
  }

  function loadStepTimer() {
    stopTimer();
    const step = currentRecipe && currentRecipe.steps && currentRecipe.steps[stepIdx];
    remainSec = step && step.timer ? Math.round(Number(step.timer) * 60) : 0;
  }

  function renderCookMode() {
    if (!currentRecipe) return;
    const steps = currentRecipe.steps || [];
    const total = steps.length || 1;
    const step = steps[stepIdx] || { text: "조리 단계가 없습니다." };
    const pct = Math.round(((stepIdx + 1) / total) * 100);
    const hasTimer = step.timer && Number(step.timer) > 0;

    cookDlg.innerHTML = `
      <div class="cm-wrap">
        <header class="cm-head">
          <div class="cm-title">
            <span>${escapeHtml(currentRecipe.emoji || "🍳")}</span>
            <strong>${escapeHtml(currentRecipe.title)}</strong>
          </div>
          <div class="cm-head-acts">
            <span class="cm-wake${wakeLock ? " on" : ""}">${wakeLock ? "☀️ 화면 유지 중" : "화면 유지"}</span>
            <button type="button" class="cm-btn" data-cm="toggleIng">${showIng ? "단계 보기" : "재료 보기"}</button>
            <button type="button" class="cm-close" data-cm="close" aria-label="쿠킹 모드 닫기">✕</button>
          </div>
        </header>

        <div class="cm-progress"><i style="width:${pct}%"></i></div>

        <div class="cm-body">
          ${showIng ? `
            <div class="cm-ing-box">
              <h3>재료 (${currentRecipe.servings || 2}인분 기준)</h3>
              <ul class="cm-ing-list">
                ${(currentRecipe.ingredients || []).map(ing => `
                  <li>
                    <span>${escapeHtml(ing.name)}</span>
                    <b>${ing.amount != null ? `${ing.amount}${escapeHtml(ing.unit || "")}` : escapeHtml(ing.note || "적당량")}</b>
                  </li>
                `).join("")}
              </ul>
            </div>
          ` : `
            <p class="cm-step-num">STEP ${stepIdx + 1} / ${total}</p>
            <p class="cm-step-text">${escapeHtml(step.text)}</p>
            ${hasTimer ? `
              <div class="cm-timer-box">
                <div class="cm-timer-val" id="cmTimerVal">${formatSec(remainSec)}</div>
                <div class="cm-timer-acts">
                  <button type="button" class="cm-btn primary" data-cm="timerToggle">${timerRunning ? "⏸ 일시정지" : "▶ 타이머 시작"}</button>
                  <button type="button" class="cm-btn" data-cm="timerReset">↻ 초기화</button>
                </div>
              </div>
            ` : ""}
            ${stepIdx === total - 1 && currentRecipe.tip ? `
              <div class="cm-tip">💡 ${escapeHtml(currentRecipe.tip)}</div>
            ` : ""}
          `}
        </div>

        <footer class="cm-foot">
          <button type="button" class="cm-nav" data-cm="prev"${stepIdx === 0 ? " disabled" : ""}>← 이전</button>
          <span class="cm-dots">${stepIdx + 1} / ${total}</span>
          <button type="button" class="cm-nav primary" data-cm="next">
            ${stepIdx === total - 1 ? "🎉 요리 완료" : "다음 단계 →"}
          </button>
        </footer>
      </div>
    `;
  }

  async function openCookMode(recipe) {
    currentRecipe = recipe;
    stepIdx = 0;
    showIng = false;
    loadStepTimer();
    await requestWakeLock();
    renderCookMode();
    if (typeof cookDlg.showModal === "function") cookDlg.showModal();
  }

  function closeCookMode() {
    stopTimer();
    releaseWakeLock();
    if (cookDlg.open) cookDlg.close();
  }

  cookDlg.addEventListener("click", e => {
    const btn = e.target.closest("[data-cm]");
    if (!btn) return;
    const act = btn.dataset.cm;
    if (act === "close") closeCookMode();
    else if (act === "toggleIng") {
      showIng = !showIng;
      renderCookMode();
    } else if (act === "prev" && stepIdx > 0) {
      stepIdx--;
      showIng = false;
      loadStepTimer();
      renderCookMode();
    } else if (act === "next") {
      const total = (currentRecipe.steps || []).length;
      if (stepIdx < total - 1) {
        stepIdx++;
        showIng = false;
        loadStepTimer();
        renderCookMode();
      } else {
        playChime();
        closeCookMode();
      }
    } else if (act === "timerToggle") {
      if (timerRunning) {
        stopTimer();
        renderCookMode();
      } else {
        if (remainSec <= 0) loadStepTimer();
        timerRunning = true;
        renderCookMode();
        timerId = setInterval(() => {
          remainSec = Math.max(0, remainSec - 1);
          const el = document.getElementById("cmTimerVal");
          if (el) el.textContent = formatSec(remainSec);
          if (remainSec === 0) {
            stopTimer();
            playChime();
            renderCookMode();
          }
        }, 1000);
      }
    } else if (act === "timerReset") {
      loadStepTimer();
      renderCookMode();
    }
  });

  cookDlg.addEventListener("close", () => {
    stopTimer();
    releaseWakeLock();
  });

  window.addEventListener("keydown", e => {
    if (!cookDlg.open) return;
    if (e.key === "ArrowRight") cookDlg.querySelector('[data-cm="next"]')?.click();
    if (e.key === "ArrowLeft") cookDlg.querySelector('[data-cm="prev"]')?.click();
  });

  function injectButton() {
    if (detailBody.querySelector(".cm-launch")) return;
    const h2 = detailBody.querySelector("h2");
    if (!h2 || typeof RECIPES === "undefined") return;
    const title = h2.textContent.trim();
    const recipe = RECIPES.find(r => r.title === title);
    if (!recipe || !recipe.steps || !recipe.steps.length) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cm-launch";
    btn.textContent = "👨‍🍳 쿠킹 모드 (큰 글씨 · 화면 유지)";
    btn.addEventListener("click", () => openCookMode(recipe));

    const head = detailBody.querySelector(".detail-head");
    if (head) head.appendChild(btn);
    else h2.insertAdjacentElement("afterend", btn);
  }

  const mo = new MutationObserver(injectButton);
  mo.observe(detailBody, { childList: true, subtree: true });
})();

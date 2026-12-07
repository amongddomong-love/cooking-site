// 우리집 살림판 앱 (2026-12-07)
(() => {
  const THEME_KEY = "cooking.theme";
  const KEYS = { trash: "house.trash", cycles: "house.cycles", bills: "house.bills", kids: "house.kids", season: "house.season" };
  const DAYS = [{ key: "mon", label: "월", full: "월요일", jsDay: 1 }, { key: "tue", label: "화", full: "화요일", jsDay: 2 }, { key: "wed", label: "수", full: "수요일", jsDay: 3 }, { key: "thu", label: "목", full: "목요일", jsDay: 4 }, { key: "fri", label: "금", full: "금요일", jsDay: 5 }, { key: "sat", label: "토", full: "토요일", jsDay: 6 }, { key: "sun", label: "일", full: "일요일", jsDay: 0 }];
  const SEASONS = [{ key: "spring", label: "🌸 봄" }, { key: "summer", label: "☀️ 여름" }, { key: "autumn", label: "🍁 가을" }, { key: "winter", label: "❄️ 겨울" }];
  const store = {
    get(key, fallback) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback)); } catch { return JSON.parse(JSON.stringify(fallback)); } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
  };
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const currentMonthKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
  const currentSeasonKey = () => { const m = new Date().getMonth() + 1; return m >= 3 && m <= 5 ? "spring" : m >= 6 && m <= 8 ? "summer" : m >= 9 && m <= 11 ? "autumn" : "winter"; };
  function calcCycleStatus(item) {
    if (!item.lastDone) return { nextDate: "미기록", diff: null, status: "soon", label: "기록 필요" };
    const base = new Date(item.lastDone + "T00:00:00");
    if (Number.isNaN(base.getTime())) return { nextDate: "미기록", diff: null, status: "soon", label: "기록 필요" };
    const next = new Date(base); next.setDate(next.getDate() + (Number(item.cycleDays) || 30));
    const today = new Date(todayStr() + "T00:00:00");
    const diff = Math.round((next - today) / 86400000);
    const nextDate = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-${String(next.getDate()).padStart(2, "0")}`;
    if (diff < 0) return { nextDate, diff, status: "over", label: `D+${Math.abs(diff)} 초과` };
    if (diff === 0) return { nextDate, diff, status: "over", label: "D-Day 오늘" };
    if (diff <= 7) return { nextDate, diff, status: "soon", label: `D-${diff}` };
    return { nextDate, diff, status: "ok", label: `D-${diff}` };
  }
  let trash = store.get(KEYS.trash, HOUSE_DEFAULTS.trash);
  let cycles = store.get(KEYS.cycles, HOUSE_DEFAULTS.cycles);
  let bills = store.get(KEYS.bills, HOUSE_DEFAULTS.bills);
  let kids = store.get(KEYS.kids, HOUSE_DEFAULTS.kids);
  let seasonData = store.get(KEYS.season, HOUSE_DEFAULTS.season);
  let activeView = "today";
  let activeSeason = currentSeasonKey();
  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = theme => {
    if (theme === "dark" || theme === "light") document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
    const isDark = theme === "dark" || (!theme && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    if (themeBtn) themeBtn.textContent = isDark ? "☀️" : "🌙";
  };
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}
  themeBtn?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const isDark = cur === "dark" || (!cur && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    const next = isDark ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    applyTheme(next);
  });
  const toastEl = document.getElementById("toast"); let toastTimer = null;
  function showToast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200); }
  function getDueAlerts() {
    const mKey = currentMonthKey(); const paidIds = new Set((bills.paid && bills.paid[mKey]) || []); const todayDate = new Date().getDate();
    const dueCycles = cycles.map(c => ({ ...c, st: calcCycleStatus(c) })).filter(c => c.st.status === "over" || c.st.status === "soon");
    const dueBills = (bills.items || []).filter(b => !paidIds.has(b.id) && b.day - todayDate <= 7);
    return { dueCycles, dueBills };
  }
  function updateAlertBadge() { const badge = document.getElementById("alertBadge"); if (!badge) return; const { dueCycles, dueBills } = getDueAlerts(); const total = dueCycles.length + dueBills.length; badge.textContent = String(total); badge.hidden = total === 0; }
  function renderTodayView() {
    const todayJs = new Date().getDay(); const todayDay = DAYS.find(d => d.jsDay === todayJs) || DAYS[0]; const todayTrash = trash[todayDay.key] || [];
    const { dueCycles, dueBills } = getDueAlerts(); const todayKids = kids.filter(k => !k.done && (k.day === "상시" || k.day === todayDay.label));
    return `<div class="hc-grid"><section class="hc-card full"><div class="hc-card-head"><h2>♻️ 분리수거 요일</h2><button type="button" class="btn-ghost" data-act="editTrash">요일 편집</button></div><div class="trash-today">오늘(<strong>${todayDay.full}</strong>) 배출: <b>${todayTrash.length ? escapeHtml(todayTrash.join(" · ")) : "배출 없음"}</b></div><div class="trash-week">${DAYS.map(d => `<div class="trash-day${d.key === todayDay.key ? " is-today" : ""}"><strong>${d.label}</strong><span>${(trash[d.key]?.length) ? escapeHtml(trash[d.key].join(", ")) : "-"}</span></div>`).join("")}</div></section>
      <section class="hc-card"><div class="hc-card-head"><h2>🔔 다가오는 교체 · 공과금</h2><a class="btn-ghost" href="#cycle" style="text-decoration:none;">전체 보기</a></div>${(dueCycles.length || dueBills.length) ? `<ul class="hc-list">${dueCycles.map(c => `<li class="hc-row"><div class="hc-info"><span class="hc-name">${escapeHtml(c.name)}</span><span class="hc-sub">예정: ${c.st.nextDate} (주기 ${c.cycleDays}일)</span></div><div class="hc-row-right"><span class="badge ${c.st.status}">${c.st.label}</span><button type="button" class="btn-ghost" data-cycle-done="${c.id}">완료</button></div></li>`).join("")}${dueBills.map(b => `<li class="hc-row"><div class="hc-info"><span class="hc-name">💳 ${escapeHtml(b.name)}</span><span class="hc-sub">매월 ${b.day}일 납부</span></div><div class="hc-row-right"><span class="badge soon">미납</span><button type="button" class="btn-ghost" data-bill-toggle="${b.id}">납부 체크</button></div></li>`).join("")}</ul>` : `<p class="hc-sub">7일 이내 임박한 교체 항목이나 미납 공과금이 없어요.</p>`}</section>
      <section class="hc-card"><div class="hc-card-head"><h2>🎒 오늘 챙길 준비물</h2><a class="btn-ghost" href="#kids" style="text-decoration:none;">전체 보기</a></div>${todayKids.length ? `<ul class="hc-list">${todayKids.map(k => `<li class="hc-row"><label class="hc-row-left"><input type="checkbox" data-kid-toggle="${k.id}"><span class="hc-info"><span class="hc-name">${escapeHtml(k.name)}</span><span class="hc-sub">${escapeHtml(k.day)}</span></span></label></li>`).join("")}</ul>` : `<p class="hc-sub">오늘 챙길 준비물을 모두 확인했어요.</p>`}</section></div>`;
  }
  function renderCycleView() {
    const mKey = currentMonthKey(); const paidSet = new Set((bills.paid && bills.paid[mKey]) || []);
    const sortedCycles = [...cycles].map(c => ({ ...c, st: calcCycleStatus(c) })).sort((a, b) => (a.st.diff ?? -999) - (b.st.diff ?? -999));
    return `<div class="hc-grid"><section class="hc-card"><div class="hc-card-head"><h2>🔄 정기 교체 · 청소 (${cycles.length})</h2></div><ul class="hc-list">${sortedCycles.map(c => `<li class="hc-row"><div class="hc-info"><span class="hc-name">${escapeHtml(c.name)}</span><span class="hc-sub">주기 ${c.cycleDays}일 · 최근: ${c.lastDone || "없음"} · 다음: ${c.st.nextDate}</span></div><div class="hc-row-right"><span class="badge ${c.st.status}">${c.st.label}</span><button type="button" class="btn-ghost" data-cycle-done="${c.id}">오늘 완료</button><button type="button" class="hc-del" data-cycle-del="${c.id}" aria-label="삭제">✕</button></div></li>`).join("")}</ul><form id="cycleForm" class="hc-form"><input name="name" type="text" placeholder="항목 (예: 에어컨 필터)" required autocomplete="off"><input name="days" class="short" type="number" min="1" max="730" value="30" required aria-label="주기(일)"><button type="submit" class="btn-primary">추가</button></form></section>
      <section class="hc-card"><div class="hc-card-head"><h2>💳 ${mKey} 공과금 체크</h2></div><ul class="hc-list">${(bills.items || []).sort((a, b) => a.day - b.day).map(b => { const paid = paidSet.has(b.id); return `<li class="hc-row${paid ? " done" : ""}"><label class="hc-row-left"><input type="checkbox" data-bill-toggle="${b.id}"${paid ? " checked" : ""}><span class="hc-info"><span class="hc-name">${escapeHtml(b.name)}</span><span class="hc-sub">매월 ${b.day}일</span></span></label><button type="button" class="hc-del" data-bill-del="${b.id}" aria-label="삭제">✕</button></li>`; }).join("")}</ul><form id="billForm" class="hc-form"><input name="name" type="text" placeholder="공과금 (예: 전기요금)" required autocomplete="off"><input name="day" class="short" type="number" min="1" max="31" value="25" required aria-label="납부일"><button type="submit" class="btn-primary">추가</button></form></section></div>`;
  }
  function renderKidsView() {
    return `<section class="hc-card"><div class="hc-card-head"><h2>🎒 아이 준비물 체크리스트</h2><button type="button" class="btn-ghost" data-act="resetKids">체크 초기화</button></div>${kids.length ? `<ul class="hc-list">${kids.map(k => `<li class="hc-row${k.done ? " done" : ""}"><label class="hc-row-left"><input type="checkbox" data-kid-toggle="${k.id}"${k.done ? " checked" : ""}><span class="hc-info"><span class="hc-name">${escapeHtml(k.name)}</span><span class="hc-sub">${escapeHtml(k.day)}</span></span></label><button type="button" class="hc-del" data-kid-del="${k.id}" aria-label="삭제">✕</button></li>`).join("")}</ul>` : `<p class="hc-sub">등록된 준비물이 없습니다.</p>`}<form id="kidForm" class="hc-form"><select name="day" class="short" aria-label="요일"><option value="상시">상시</option><option value="월">월요일</option><option value="화">화요일</option><option value="수">수요일</option><option value="목">목요일</option><option value="금">금요일</option></select><input name="name" type="text" placeholder="준비물 (예: 리코더, 준비물 가방)" required autocomplete="off"><button type="submit" class="btn-primary">추가</button></form></section>`;
  }
  function renderSeasonView() {
    const list = seasonData[activeSeason] || [];
    return `<section class="hc-card"><div class="hc-card-head"><h2>🍃 계절별 집안일</h2><button type="button" class="btn-ghost" data-act="resetSeason">현재 계절 초기화</button></div><div class="chips" style="margin-top:0;">${SEASONS.map(s => `<button type="button" class="chip" data-season="${s.key}" aria-pressed="${s.key === activeSeason}">${s.label}</button>`).join("")}</div><ul class="hc-list">${list.map(item => `<li class="hc-row${item.done ? " done" : ""}"><label class="hc-row-left"><input type="checkbox" data-season-toggle="${item.id}"${item.done ? " checked" : ""}><span class="hc-name">${escapeHtml(item.name)}</span></label><button type="button" class="hc-del" data-season-del="${item.id}" aria-label="삭제">✕</button></li>`).join("")}</ul><form id="seasonForm" class="hc-form"><input name="name" type="text" placeholder="계절 할 일 추가" required autocomplete="off"><button type="submit" class="btn-primary">추가</button></form></section>
      <section class="hc-backup"><span>다른 기기로 옮기거나 보관할 때 살림판 데이터를 JSON 파일로 백업할 수 있어요.</span><div style="display:flex; gap:8px;"><button type="button" class="btn-ghost" data-act="export">⬇ 백업 내보내기</button><button type="button" class="btn-ghost" data-act="import">⬆ 백업 불러오기</button></div></section>`;
  }
  const trashDlg = document.getElementById("trashDlg"); const trashForm = document.getElementById("trashForm"); const trashClose = document.getElementById("trashClose");
  function openTrashEditor() {
    if (!trashForm || !trashDlg) return;
    trashForm.innerHTML = DAYS.map(d => `<div class="trash-edit-row"><label for="tr_${d.key}">${d.full}</label><input id="tr_${d.key}" name="${d.key}" type="text" value="${escapeHtml((trash[d.key] || []).join(", "))}" placeholder="쉼표로 구분"></div>`).join("") + `<div style="display:flex; justify-content:flex-end; gap:8px; margin-top:6px;"><button type="submit" class="btn-primary">저장</button></div>`;
    trashDlg.showModal?.();
  }
  trashClose?.addEventListener("click", () => trashDlg.close());
  trashDlg?.addEventListener("click", e => { if (e.target === trashDlg) trashDlg.close(); });
  trashForm?.addEventListener("submit", e => { e.preventDefault(); const fd = new FormData(trashForm); const next = {}; DAYS.forEach(d => { const val = String(fd.get(d.key) || "").trim(); next[d.key] = val ? val.split(",").map(s => s.trim()).filter(Boolean) : []; }); trash = next; store.set(KEYS.trash, trash); trashDlg.close(); render(); showToast("분리수거 요일을 저장했어요"); });
  const importFile = document.getElementById("importFile");
  importFile?.addEventListener("change", e => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { try { const data = JSON.parse(String(reader.result)); if (data.trash) { trash = data.trash; store.set(KEYS.trash, trash); } if (Array.isArray(data.cycles)) { cycles = data.cycles; store.set(KEYS.cycles, cycles); } if (data.bills) { bills = data.bills; store.set(KEYS.bills, bills); } if (Array.isArray(data.kids)) { kids = data.kids; store.set(KEYS.kids, kids); } if (data.season) { seasonData = data.season; store.set(KEYS.season, seasonData); } render(); showToast("백업 데이터를 복원했어요"); } catch { showToast("올바른 백업 파일이 아닙니다"); } importFile.value = ""; };
    reader.readAsText(file);
  });
  const viewEl = document.getElementById("view");
  function render() {
    document.querySelectorAll(".hc-tabs-row a[data-view]").forEach(a => { if (a.dataset.view === activeView) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (!viewEl) return;
    if (activeView === "today") viewEl.innerHTML = renderTodayView();
    else if (activeView === "cycle") viewEl.innerHTML = renderCycleView();
    else if (activeView === "kids") viewEl.innerHTML = renderKidsView();
    else viewEl.innerHTML = renderSeasonView();
    updateAlertBadge();
  }
  viewEl?.addEventListener("click", e => {
    const cycDone = e.target.closest("[data-cycle-done]"); if (cycDone) { const item = cycles.find(c => c.id === cycDone.dataset.cycleDone); if (item) { item.lastDone = todayStr(); store.set(KEYS.cycles, cycles); render(); showToast(`'${item.name}' 오늘 완료로 갱신됨`); } return; }
    const cycDel = e.target.closest("[data-cycle-del]"); if (cycDel) { cycles = cycles.filter(c => c.id !== cycDel.dataset.cycleDel); store.set(KEYS.cycles, cycles); render(); return; }
    const billDel = e.target.closest("[data-bill-del]"); if (billDel) { bills.items = (bills.items || []).filter(b => b.id !== billDel.dataset.billDel); store.set(KEYS.bills, bills); render(); return; }
    const billBtn = e.target.closest("button[data-bill-toggle]"); if (billBtn) { toggleBill(billBtn.dataset.billToggle); return; }
    const kidDel = e.target.closest("[data-kid-del]"); if (kidDel) { kids = kids.filter(k => k.id !== kidDel.dataset.kidDel); store.set(KEYS.kids, kids); render(); return; }
    const seasonBtn = e.target.closest("[data-season]"); if (seasonBtn) { activeSeason = seasonBtn.dataset.season; render(); return; }
    const seasonDel = e.target.closest("[data-season-del]"); if (seasonDel) { seasonData[activeSeason] = (seasonData[activeSeason] || []).filter(i => i.id !== seasonDel.dataset.seasonDel); store.set(KEYS.season, seasonData); render(); return; }
    const actBtn = e.target.closest("[data-act]");
    if (actBtn) {
      const act = actBtn.dataset.act;
      if (act === "editTrash") openTrashEditor();
      else if (act === "resetKids") { kids.forEach(k => { k.done = false; }); store.set(KEYS.kids, kids); render(); showToast("준비물 체크를 초기화했어요"); }
      else if (act === "resetSeason") { (seasonData[activeSeason] || []).forEach(i => { i.done = false; }); store.set(KEYS.season, seasonData); render(); showToast("현재 계절 체크를 초기화했어요"); }
      else if (act === "export") { const blob = new Blob([JSON.stringify({ trash, cycles, bills, kids, season: seasonData }, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `home-care-backup-${todayStr()}.json`; a.click(); URL.revokeObjectURL(a.href); showToast("백업 파일을 저장했어요"); }
      else if (act === "import") importFile?.click();
    }
  });
  viewEl?.addEventListener("change", e => {
    const billChk = e.target.closest("input[data-bill-toggle]"); if (billChk) { toggleBill(billChk.dataset.billToggle); return; }
    const kidChk = e.target.closest("[data-kid-toggle]"); if (kidChk) { const item = kids.find(k => k.id === kidChk.dataset.kidToggle); if (item) { item.done = kidChk.checked; store.set(KEYS.kids, kids); render(); } return; }
    const sChk = e.target.closest("[data-season-toggle]"); if (sChk) { const item = (seasonData[activeSeason] || []).find(i => i.id === sChk.dataset.seasonToggle); if (item) { item.done = sChk.checked; store.set(KEYS.season, seasonData); render(); } }
  });
  viewEl?.addEventListener("submit", e => {
    e.preventDefault(); const fd = new FormData(e.target);
    if (e.target.id === "cycleForm") { const name = String(fd.get("name") || "").trim(); const days = Math.max(1, Number(fd.get("days")) || 30); if (!name) return; cycles.push({ id: "c" + Date.now(), name, cycleDays: days, lastDone: todayStr() }); store.set(KEYS.cycles, cycles); render(); showToast(`'${name}' 추가됨`); }
    else if (e.target.id === "billForm") { const name = String(fd.get("name") || "").trim(); const day = Math.min(31, Math.max(1, Number(fd.get("day")) || 25)); if (!name) return; bills.items = bills.items || []; bills.items.push({ id: "b" + Date.now(), name, day }); store.set(KEYS.bills, bills); render(); showToast(`'${name}' 추가됨`); }
    else if (e.target.id === "kidForm") { const day = String(fd.get("day") || "상시"); const name = String(fd.get("name") || "").trim(); if (!name) return; kids.push({ id: "k" + Date.now(), day, name, done: false }); store.set(KEYS.kids, kids); render(); showToast(`'${name}' 추가됨`); }
    else if (e.target.id === "seasonForm") { const name = String(fd.get("name") || "").trim(); if (!name) return; seasonData[activeSeason] = seasonData[activeSeason] || []; seasonData[activeSeason].push({ id: "s" + Date.now(), name, done: false }); store.set(KEYS.season, seasonData); render(); showToast(`'${name}' 추가됨`); }
  });
  function toggleBill(id) { const mKey = currentMonthKey(); bills.paid = bills.paid || {}; const list = new Set(bills.paid[mKey] || []); if (list.has(id)) list.delete(id); else list.add(id); bills.paid[mKey] = [...list]; store.set(KEYS.bills, bills); render(); }
  function syncView() { const h = location.hash.replace(/^#/, ""); activeView = ["today", "cycle", "kids", "season"].includes(h) ? h : "today"; render(); }
  window.addEventListener("hashchange", syncView);
  syncView();
})();

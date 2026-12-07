// 이번 주 식단 · 장보기 앱 (2026-12-07)
(() => {
  const THEME_KEY = "cooking.theme";
  const FAV_KEY = "cooking.favorites";
  const PLAN_KEY = "meal.plan";
  const CHECK_KEY = "meal.checked";
  const CUSTOM_KEY = "meal.custom";
  const DAYS = [
    { key: "mon", label: "월요일", short: "월", jsDay: 1 },
    { key: "tue", label: "화요일", short: "화", jsDay: 2 },
    { key: "wed", label: "수요일", short: "수", jsDay: 3 },
    { key: "thu", label: "목요일", short: "목", jsDay: 4 },
    { key: "fri", label: "금요일", short: "금", jsDay: 5 },
    { key: "sat", label: "토요일", short: "토", jsDay: 6 },
    { key: "sun", label: "일요일", short: "일", jsDay: 0 },
  ];
  const SLOTS = [{ key: "am", label: "🌅 아침" }, { key: "pm", label: "🌙 저녁" }];
  const ALL_RECIPES = typeof RECIPES !== "undefined" && Array.isArray(RECIPES) ? RECIPES : [];
  const RECIPE_MAP = new Map(ALL_RECIPES.map(r => [r.id, r]));
  const KAMIS_ITEMS = typeof PRICES !== "undefined" && PRICES?.kamis?.items ? Object.values(PRICES.kamis.items) : [];
  const store = {
    get(key, fallback) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
  };
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function formatAmount(n) {
    if (n >= 10) return String(Math.round(n));
    const r = Math.round(n * 10) / 10;
    const fractions = { 0.3: "⅓", 0.5: "½", 0.7: "⅔" };
    const whole = Math.floor(r);
    const frac = Math.round((r - whole) * 10) / 10;
    if (fractions[frac]) return (whole ? whole : "") + fractions[frac];
    return String(r);
  }
  function createEmptyPlan() { const days = {}; DAYS.forEach(d => { days[d.key] = { am: [], pm: [] }; }); return { days }; }
  function loadPlan() {
    const saved = store.get(PLAN_KEY, null);
    const plan = createEmptyPlan();
    if (saved && saved.days) {
      DAYS.forEach(d => {
        SLOTS.forEach(s => {
          const arr = saved.days[d.key]?.[s.key];
          if (Array.isArray(arr)) {
            plan.days[d.key][s.key] = arr.filter(item => item && RECIPE_MAP.has(item.id)).map(item => ({ id: item.id, servings: Math.max(1, Number(item.servings) || 2) }));
          }
        });
      });
    }
    return plan;
  }
  let plan = loadPlan();
  let checkedMap = store.get(CHECK_KEY, {});
  let customItems = store.get(CUSTOM_KEY, []);
  const favorites = new Set(store.get(FAV_KEY, []));
  let activeView = "plan";
  let autoOpts = { kids: true, banchan: true, includeSM: false };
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
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200); }
  function savePlan() { store.set(PLAN_KEY, plan); updateShopBadge(); }
  function findPrice(ingName) {
    const clean = ingName.replace(/\s+/g, "");
    let best = null;
    for (const k of KAMIS_ITEMS) {
      if (!k || !k.item || !k.p) continue;
      const itemClean = k.item.replace(/\s+/g, "");
      if (clean === itemClean) return k;
      if (itemClean.length >= 2 && clean.includes(itemClean)) { if (!best || itemClean.length > best.item.length) best = k; }
    }
    return best;
  }
  function buildShoppingList() {
    const map = new Map();
    DAYS.forEach(d => {
      SLOTS.forEach(s => {
        plan.days[d.key][s.key].forEach(entry => {
          const r = RECIPE_MAP.get(entry.id);
          if (!r || !Array.isArray(r.ingredients)) return;
          const baseSrv = Number(r.servings) || 2;
          const ratio = entry.servings / baseSrv;
          r.ingredients.forEach(ing => {
            const name = (ing.name || "").trim();
            if (!name) return;
            const unit = (ing.unit || "").trim();
            const isNum = typeof ing.amount === "number" && !Number.isNaN(ing.amount);
            const key = isNum ? `${name}|${unit}` : `${name}|note|${ing.note || ""}`;
            if (!map.has(key)) map.set(key, { key, name, unit, amount: isNum ? 0 : null, note: ing.note || "", recipes: new Set(), price: findPrice(name) });
            const item = map.get(key);
            if (isNum) item.amount += ing.amount * ratio;
            item.recipes.add(r.title);
          });
        });
      });
    });
    return [...map.values()].sort((a, b) => { const ca = !!checkedMap[a.key], cb = !!checkedMap[b.key]; return ca !== cb ? (ca ? 1 : -1) : a.name.localeCompare(b.name, "ko"); });
  }
  function updateShopBadge() {
    const badge = document.getElementById("shopBadge");
    if (!badge) return;
    const remain = buildShoppingList().filter(i => !checkedMap[i.key]).length + customItems.filter(c => !c.checked).length;
    badge.textContent = String(remain);
    badge.hidden = remain === 0;
  }
  function autoFill(replaceAll) {
    const pool = ALL_RECIPES.filter(r => autoOpts.includeSM || !r.sm);
    if (!pool.length) return;
    const kidsPool = pool.filter(r => (r.tags || []).includes("kids"));
    const banchanPool = pool.filter(r => r.category === "반찬");
    const mainPool = pool.filter(r => r.category !== "반찬");
    const pickRandom = (arr, usedIds) => { const cand = arr.filter(r => !usedIds.has(r.id)); const src = cand.length ? cand : arr; if (!src.length) return null; const chosen = src[Math.floor(Math.random() * src.length)]; usedIds.add(chosen.id); return chosen; };
    const used = new Set();
    if (!replaceAll) DAYS.forEach(d => SLOTS.forEach(s => plan.days[d.key][s.key].forEach(e => used.add(e.id))));
    else plan = createEmptyPlan();
    DAYS.forEach((d, idx) => {
      SLOTS.forEach(s => {
        if (plan.days[d.key][s.key].length > 0) return;
        const primaryPool = autoOpts.kids && s.key === "am" && idx % 2 === 0 && kidsPool.length ? kidsPool : mainPool;
        const main = pickRandom(primaryPool, used);
        if (main) plan.days[d.key][s.key].push({ id: main.id, servings: Number(main.servings) || 2 });
        if (autoOpts.banchan && s.key === "pm" && idx % 2 === 1 && banchanPool.length) { const side = pickRandom(banchanPool, used); if (side) plan.days[d.key][s.key].push({ id: side.id, servings: Number(side.servings) || 2 }); }
      });
    });
    savePlan(); render(); showToast(replaceAll ? "7일 식단을 새로 채웠어요" : "빈 칸을 자동으로 채웠어요");
  }
  function renderPlanView() {
    const todayJs = new Date().getDay();
    const totalCount = DAYS.reduce((sum, d) => sum + plan.days[d.key].am.length + plan.days[d.key].pm.length, 0);
    return `
      <section class="meal-bar">
        <div class="meal-bar-opts">
          <label><input type="checkbox" data-opt="kids"${autoOpts.kids ? " checked" : ""}> 초등 메뉴 포함</label>
          <label><input type="checkbox" data-opt="banchan"${autoOpts.banchan ? " checked" : ""}> 밑반찬 곁들이기</label>
          <label><input type="checkbox" data-opt="includeSM"${autoOpts.includeSM ? " checked" : ""}> 샐러드마스터 포함</label>
        </div>
        <div class="meal-bar-acts">
          <button type="button" class="btn-primary" data-act="autofill">✨ 빈 칸 채우기</button>
          <button type="button" class="btn-ghost" data-act="refill">🎲 전체 다시 짜기</button>
          <button type="button" class="btn-ghost" data-act="clear"${totalCount ? "" : " disabled"}>비우기</button>
        </div>
      </section>
      <section class="week-grid" aria-label="주간 식단표">
        ${DAYS.map(d => {
          const isToday = d.jsDay === todayJs;
          return `<div class="day-col${isToday ? " is-today" : ""}"><div class="day-head"><span>${d.label}</span>${isToday ? "<small>오늘</small>" : ""}</div>
            ${SLOTS.map(s => {
              const items = plan.days[d.key][s.key];
              return `<div class="slot" data-day="${d.key}" data-slot="${s.key}"><div class="slot-head"><span>${s.label}</span><button type="button" class="slot-add" data-open-picker="${d.key}:${s.key}">+ 추가</button></div>
                ${items.length ? items.map((entry, idx) => {
                  const r = RECIPE_MAP.get(entry.id); if (!r) return "";
                  const badges = []; if ((r.tags || []).includes("kids")) badges.push("초등"); if (r.category === "반찬") badges.push("밑반찬"); if (r.sm) badges.push("SM");
                  return `<div class="meal-item" draggable="true" data-drag="${d.key}:${s.key}:${idx}"><div class="meal-item-top"><span class="meal-item-name">${escapeHtml(r.emoji || "🍽")} ${escapeHtml(r.title)}</span><button type="button" class="meal-item-del" data-del="${d.key}:${s.key}:${idx}" aria-label="삭제">✕</button></div><div class="meal-item-foot"><span class="meal-tags">${badges.join(" · ") || escapeHtml(r.cuisine || "")}</span><span class="srv-ctrl"><button type="button" data-srv="${d.key}:${s.key}:${idx}:-1" aria-label="인분 줄이기">-</button><span>${entry.servings}인</span><button type="button" data-srv="${d.key}:${s.key}:${idx}:1" aria-label="인분 늘리기">+</button></span></div></div>`;
                }).join("") : `<p class="slot-empty">메뉴를 추가하세요</p>`}</div>`;
            }).join("")}</div>`;
        }).join("")}
      </section>`;
  }
  function renderShopView() {
    const items = buildShoppingList();
    const totalItems = items.length + customItems.length;
    const checkedCount = items.filter(i => checkedMap[i.key]).length + customItems.filter(c => c.checked).length;
    const matchedMap = new Map();
    items.forEach(i => { if (i.price && !matchedMap.has(i.price.item)) matchedMap.set(i.price.item, i.price); });
    const matchedList = [...matchedMap.values()];
    const estTotal = matchedList.reduce((s, p) => s + (Number(p.p) || 0), 0);
    const priceDay = typeof PRICES !== "undefined" && PRICES?.kamis ? PRICES.kamis.day : "";
    return `
      <div class="shop-layout">
        <section class="shop-card">
          <h2><span>🛒 식단 재료 목록 (${items.length})</span>${checkedCount ? `<button type="button" class="btn-ghost" data-act="uncheckAll">체크 초기화</button>` : ""}</h2>
          ${items.length ? `<ul class="shop-list">${items.map(i => {
            const done = !!checkedMap[i.key];
            const amtText = i.amount !== null ? `${formatAmount(i.amount)}${i.unit}` : (i.note || "적당량");
            const priceTag = i.price ? `<span class="shop-price">참고 ${Number(i.price.p).toLocaleString("ko-KR")}원 / ${escapeHtml(i.price.unit)}</span>` : "";
            return `<li class="shop-row${done ? " done" : ""}"><input type="checkbox" data-check="${escapeHtml(i.key)}"${done ? " checked" : ""}><div class="shop-info"><div class="shop-top"><span class="shop-name">${escapeHtml(i.name)}</span><span class="shop-amt">${escapeHtml(amtText)}</span></div><div class="shop-meta"><span>${escapeHtml([...i.recipes].join(", "))}</span>${priceTag}</div></div></li>`;
          }).join("")}</ul>` : `<p class="empty">식단표에 메뉴를 넣으면 필요한 재료가 자동으로 합산됩니다.</p>`}
          <h2 style="margin-top:22px;"><span>📝 직접 추가한 장보기 (${customItems.length})</span></h2>
          ${customItems.length ? `<ul class="shop-list">${customItems.map((c, idx) => `<li class="shop-row${c.checked ? " done" : ""}"><input type="checkbox" data-custom-check="${idx}"${c.checked ? " checked" : ""}><div class="shop-info"><div class="shop-top"><span class="shop-name">${escapeHtml(c.name)}</span><span>${c.note ? `<span class="shop-amt" style="margin-right:8px;">${escapeHtml(c.note)}</span>` : ""}<button type="button" class="meal-item-del" data-custom-del="${idx}" aria-label="삭제">✕</button></span></div></div></li>`).join("")}</ul>` : `<p class="price-note">우유, 과일, 휴지 등 식단 외 필요한 물품을 추가해 두세요.</p>`}
          <form id="customForm" class="custom-form"><input name="name" type="text" placeholder="품목 (예: 우유)" required autocomplete="off"><input name="note" class="note-in" type="text" placeholder="수량/메모 (예: 1L)" autocomplete="off"><button type="submit" class="btn-primary">추가</button></form>
        </section>
        <aside class="shop-card">
          <h2><span>💰 장보기 요약</span></h2>
          <div class="summary-kpi"><div class="kpi-box"><small>장보기 진행</small><b>${checkedCount} / ${totalItems}</b></div><div class="kpi-box"><small>매칭 품목 참고 합계</small><b>${estTotal ? estTotal.toLocaleString("ko-KR") + "원" : "-"}</b></div></div>
          <p class="price-note">• 참고 합계는 식단 재료 중 KAMIS 소매 시세와 매칭된 <strong>${matchedList.length}개 품목</strong>의 1단위 기준가 합입니다${priceDay ? ` (${priceDay} 기준)` : ""}.<br>• 집에 이미 있는 기본 양념류는 체크해서 제외하고 장을 보세요.</p>
        </aside>
      </div>`;
  }
  function buildShareText() {
    const lines = ["[이번 주 식단표]"];
    DAYS.forEach(d => {
      const am = plan.days[d.key].am.map(e => { const r = RECIPE_MAP.get(e.id); return r ? `${r.title}(${e.servings}인)` : ""; }).filter(Boolean).join(", ");
      const pm = plan.days[d.key].pm.map(e => { const r = RECIPE_MAP.get(e.id); return r ? `${r.title}(${e.servings}인)` : ""; }).filter(Boolean).join(", ");
      if (am || pm) lines.push(`• ${d.short}: 아침 ${am || "-"} / 저녁 ${pm || "-"}`);
    });
    const shop = buildShoppingList().filter(i => !checkedMap[i.key]);
    const customs = customItems.filter(c => !c.checked);
    lines.push("", "[장보기 목록 (미구매)]");
    shop.forEach(i => { const amt = i.amount !== null ? `${formatAmount(i.amount)}${i.unit}` : (i.note || "적당량"); lines.push(`□ ${i.name} ${amt}`); });
    customs.forEach(c => { lines.push(`□ ${c.name}${c.note ? " " + c.note : ""}`); });
    return lines.join("\n");
  }
  function renderPrintView() {
    const items = buildShoppingList();
    return `
      <div class="print-actions"><button type="button" class="btn-primary" data-act="print">🖨 인쇄 / PDF 저장</button><button type="button" class="btn-ghost" data-act="copyText">📋 텍스트 복사 (공유용)</button></div>
      <section class="print-sheet">
        <h2>🗓 이번 주 식단표 & 장보기</h2>
        <table class="print-table"><thead><tr><th>요일</th><th>🌅 아침</th><th>🌙 저녁</th></tr></thead>
          <tbody>${DAYS.map(d => { const fmt = arr => arr.map(e => { const r = RECIPE_MAP.get(e.id); return r ? `${escapeHtml(r.title)} (${e.servings}인)` : ""; }).filter(Boolean).join("<br>") || "-"; return `<tr><th>${d.label}</th><td>${fmt(plan.days[d.key].am)}</td><td>${fmt(plan.days[d.key].pm)}</td></tr>`; }).join("")}</tbody>
        </table>
        <h3>🛒 장보기 체크리스트</h3>
        ${items.length || customItems.length ? `<ul class="print-shop-grid">${items.map(i => { const amt = i.amount !== null ? `${formatAmount(i.amount)}${i.unit}` : (i.note || "적당량"); return `<li>${checkedMap[i.key] ? "☑" : "☐"} <strong>${escapeHtml(i.name)}</strong> — ${escapeHtml(amt)}</li>`; }).join("")}${customItems.map(c => `<li>${c.checked ? "☑" : "☐"} <strong>${escapeHtml(c.name)}</strong>${c.note ? " — " + escapeHtml(c.note) : ""}</li>`).join("")}</ul>` : `<p class="price-note">등록된 장보기 항목이 없습니다.</p>`}
      </section>`;
  }
  const pickerDlg = document.getElementById("pickerDlg");
  const pickerSearch = document.getElementById("pickerSearch");
  const pickerFilters = document.getElementById("pickerFilters");
  const pickerList = document.getElementById("pickerList");
  const pickerTitle = document.getElementById("pickerTitle");
  const pickerSub = document.getElementById("pickerSub");
  const pickerClose = document.getElementById("pickerClose");
  let pickerTarget = null;
  let pickerCat = "전체";
  const PICKER_CATS = ["전체", "즐겨찾기", "한식", "양식", "이색", "밑반찬", "초등", "샐러드마스터"];
  function renderPicker() {
    if (!pickerFilters || !pickerList) return;
    pickerFilters.innerHTML = PICKER_CATS.map(c => `<button type="button" class="chip" data-pcat="${c}" aria-pressed="${c === pickerCat}">${c === "즐겨찾기" ? "❤️ " : ""}${c}</button>`).join("");
    const q = (pickerSearch ? pickerSearch.value : "").trim().toLowerCase();
    const list = ALL_RECIPES.filter(r => {
      if (pickerCat === "즐겨찾기" && !favorites.has(r.id)) return false;
      if (pickerCat === "한식" && (r.sm || r.cuisine !== "한식")) return false;
      if (pickerCat === "양식" && (r.sm || r.cuisine !== "양식")) return false;
      if (pickerCat === "이색" && (r.sm || r.cuisine !== "이색")) return false;
      if (pickerCat === "밑반찬" && (r.sm || r.category !== "반찬")) return false;
      if (pickerCat === "초등" && !(r.tags || []).includes("kids")) return false;
      if (pickerCat === "샐러드마스터" && !r.sm) return false;
      if (!q) return true;
      const hay = [r.title, r.cuisine, r.category, ...(r.ingredients || []).map(i => i.name)].join(" ").toLowerCase();
      return q.split(/\s+/).every(w => hay.includes(w));
    });
    pickerList.innerHTML = list.length ? list.map(r => `<button type="button" class="pick-btn" data-pick-id="${escapeHtml(r.id)}"><span class="pick-emoji">${escapeHtml(r.emoji || "🍽")}</span><span class="pick-info"><b>${escapeHtml(r.title)}</b><small>${escapeHtml(r.sm ? "샐러드마스터" : (r.cuisine || ""))} · ${escapeHtml(r.category || "")} · ${r.servings || 2}인분</small></span></button>`).join("") : `<p class="empty" style="grid-column:1/-1;">일치하는 레시피가 없습니다.</p>`;
  }
  function openPicker(dayKey, slotKey) {
    pickerTarget = { day: dayKey, slot: slotKey };
    const dayObj = DAYS.find(d => d.key === dayKey);
    const slotObj = SLOTS.find(s => s.key === slotKey);
    if (pickerTitle) pickerTitle.textContent = `${dayObj ? dayObj.label : ""} ${slotObj ? slotObj.label : ""} 메뉴 추가`;
    if (pickerSub) pickerSub.textContent = "선택하면 식단표에 바로 들어가고 장보기 목록에 합산됩니다.";
    if (pickerSearch) pickerSearch.value = "";
    renderPicker();
    pickerDlg?.showModal?.();
  }
  pickerClose?.addEventListener("click", () => pickerDlg.close());
  pickerDlg?.addEventListener("click", e => { if (e.target === pickerDlg) pickerDlg.close(); });
  pickerSearch?.addEventListener("input", renderPicker);
  pickerFilters?.addEventListener("click", e => { const btn = e.target.closest("[data-pcat]"); if (!btn) return; pickerCat = btn.dataset.pcat; renderPicker(); });
  pickerList?.addEventListener("click", e => {
    const btn = e.target.closest("[data-pick-id]"); if (!btn || !pickerTarget) return;
    const r = RECIPE_MAP.get(btn.dataset.pickId); if (!r) return;
    plan.days[pickerTarget.day][pickerTarget.slot].push({ id: r.id, servings: Number(r.servings) || 2 });
    savePlan(); pickerDlg.close(); render(); showToast(`'${r.title}' 추가됨`);
  });
  const viewEl = document.getElementById("view");
  let dragSource = null;
  function render() {
    document.querySelectorAll(".meal-tabs-row a[data-view]").forEach(a => { if (a.dataset.view === activeView) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (!viewEl) return;
    if (activeView === "plan") viewEl.innerHTML = renderPlanView();
    else if (activeView === "shop") viewEl.innerHTML = renderShopView();
    else viewEl.innerHTML = renderPrintView();
    updateShopBadge();
  }
  viewEl?.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-open-picker]"); if (addBtn) { const [d, s] = addBtn.dataset.openPicker.split(":"); openPicker(d, s); return; }
    const delBtn = e.target.closest("[data-del]"); if (delBtn) { const [d, s, idx] = delBtn.dataset.del.split(":"); plan.days[d][s].splice(Number(idx), 1); savePlan(); render(); return; }
    const srvBtn = e.target.closest("[data-srv]"); if (srvBtn) { const [d, s, idx, delta] = srvBtn.dataset.srv.split(":"); const entry = plan.days[d][s][Number(idx)]; if (entry) { entry.servings = Math.max(1, Math.min(12, entry.servings + Number(delta))); savePlan(); render(); } return; }
    const customDel = e.target.closest("[data-custom-del]"); if (customDel) { customItems.splice(Number(customDel.dataset.customDel), 1); store.set(CUSTOM_KEY, customItems); render(); return; }
    const actBtn = e.target.closest("[data-act]");
    if (actBtn) {
      const act = actBtn.dataset.act;
      if (act === "autofill") autoFill(false);
      else if (act === "refill") autoFill(true);
      else if (act === "clear") { if (confirm("이번 주 식단표를 모두 비울까요?")) { plan = createEmptyPlan(); savePlan(); render(); showToast("식단표를 비웠어요"); } }
      else if (act === "uncheckAll") { checkedMap = {}; customItems.forEach(c => { c.checked = false; }); store.set(CHECK_KEY, checkedMap); store.set(CUSTOM_KEY, customItems); render(); showToast("체크를 초기화했어요"); }
      else if (act === "print") window.print();
      else if (act === "copyText") { navigator.clipboard?.writeText(buildShareText()).then(() => showToast("식단·장보기 텍스트를 복사했어요"), () => showToast("복사에 실패했어요")); }
    }
  });
  viewEl?.addEventListener("change", e => {
    const opt = e.target.closest("[data-opt]"); if (opt) { autoOpts[opt.dataset.opt] = opt.checked; return; }
    const chk = e.target.closest("[data-check]"); if (chk) { checkedMap[chk.dataset.check] = chk.checked; store.set(CHECK_KEY, checkedMap); render(); return; }
    const cchk = e.target.closest("[data-custom-check]"); if (cchk) { const item = customItems[Number(cchk.dataset.customCheck)]; if (item) { item.checked = cchk.checked; store.set(CUSTOM_KEY, customItems); render(); } }
  });
  viewEl?.addEventListener("submit", e => {
    if (e.target.id !== "customForm") return; e.preventDefault();
    const fd = new FormData(e.target); const name = String(fd.get("name") || "").trim(); const note = String(fd.get("note") || "").trim(); if (!name) return;
    customItems.push({ id: "c" + Date.now(), name, note, checked: false }); store.set(CUSTOM_KEY, customItems); render(); showToast(`'${name}' 추가됨`);
  });
  viewEl?.addEventListener("dragstart", e => { const item = e.target.closest("[data-drag]"); if (!item) return; dragSource = item.dataset.drag; e.dataTransfer.effectAllowed = "move"; });
  viewEl?.addEventListener("dragover", e => { const slot = e.target.closest(".slot"); if (!slot || !dragSource) return; e.preventDefault(); slot.classList.add("drag-over"); });
  viewEl?.addEventListener("dragleave", e => { e.target.closest(".slot")?.classList.remove("drag-over"); });
  viewEl?.addEventListener("drop", e => {
    const slot = e.target.closest(".slot"); if (!slot || !dragSource) return; e.preventDefault(); slot.classList.remove("drag-over");
    const [sd, ss, sidx] = dragSource.split(":"); const td = slot.dataset.day; const ts = slot.dataset.slot; dragSource = null; if (sd === td && ss === ts) return;
    const [moved] = plan.days[sd][ss].splice(Number(sidx), 1); if (moved) { plan.days[td][ts].push(moved); savePlan(); render(); }
  });
  function syncView() { const h = location.hash.replace(/^#/, ""); activeView = ["plan", "shop", "print"].includes(h) ? h : "plan"; render(); }
  window.addEventListener("hashchange", syncView);
  syncView();
})();

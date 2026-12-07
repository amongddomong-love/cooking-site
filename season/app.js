// 제철 달력 로직 (2026-12-07)
(() => {
  const THEME_KEY = "cooking.theme";
  const SEASON_MAP = {
    1: [{ name: "무", tip: "단단하고 무거운 것이 수분이 많고 시원해요.", kw: ["무"] }, { name: "시금치", tip: "뿌리 선홍빛이 선명한 것이 달고 연해요.", kw: ["시금치"] }, { name: "대파", tip: "흰 줄기가 단단하고 푸른 잎이 싱싱한 것.", kw: ["대파"] }, { name: "감자", tip: "껍질이 매끄럽고 흠집 없는 것.", kw: ["감자"] }],
    2: [{ name: "시금치", tip: "겨울 노지 시금치가 가장 달큰할 때예요.", kw: ["시금치"] }, { name: "콩나물", tip: "줄기가 통통하고 잔뿌리가 깔끔한 것.", kw: ["콩나물"] }, { name: "고구마", tip: "저장 숙성된 밤·호박고구마가 단맛이 깊어요.", kw: ["고구마"] }, { name: "양파", tip: "단단하고 껍질이 잘 마른 것.", kw: ["양파"] }],
    3: [{ name: "봄동·배추", tip: "속이 노랗고 잎이 연한 것이 무침에 좋아요.", kw: ["배추", "봄동"] }, { name: "달래·부추", tip: "향이 짙고 잎이 얇고 연한 것.", kw: ["달래", "부추"] }, { name: "미나리", tip: "줄기가 곧고 향긋한 것.", kw: ["미나리"] }, { name: "주꾸미", tip: "통통하고 다리가 탄력 있는 것.", kw: ["주꾸미"] }],
    4: [{ name: "두릅·취나물", tip: "순이 연한 초록빛인 것.", kw: ["두릅", "취나물"] }, { name: "양배추", tip: "봄 양배추는 잎이 얇고 달아 생채·찜에 좋아요.", kw: ["양배추"] }, { name: "애호박", tip: "꼭지 단면이 깨끗하고 윤기가 도는 것.", kw: ["애호박", "호박"] }, { name: "머위", tip: "잎이 짙고 뻣뻣하지 않은 것.", kw: ["머위"] }],
    5: [{ name: "마늘쫑", tip: "끝이 마르지 않고 통통하게 아삭한 것.", kw: ["마늘쫑", "마늘"] }, { name: "감자", tip: "햇감자는 껍질이 얇아 찌개·조림에 좋아요.", kw: ["감자"] }, { name: "오이", tip: "가시가 살아 있고 끝이 굵은 것.", kw: ["오이"] }, { name: "상추", tip: "잎이 넓고 싱싱하며 시들지 않은 것.", kw: ["상추"] }],
    6: [{ name: "감자", tip: "수분감이 좋아 볶음·조림·국에 두루 잘 맞아요.", kw: ["감자"] }, { name: "가지", tip: "보랏빛이 진하고 굽거나 찜할 때 부드러워요.", kw: ["가지"] }, { name: "오이", tip: "수분 보충용 냉국·무침에 좋아요.", kw: ["오이"] }, { name: "양파", tip: "햇양파는 수분이 많아 생으로도 맵지 않아요.", kw: ["양파"] }],
    7: [{ name: "애호박", tip: "여름 애호박은 볶음·찌개·전에 딱 좋아요.", kw: ["애호박", "호박"] }, { name: "토마토", tip: "꼭지가 싱싱하고 묵직한 것.", kw: ["토마토"] }, { name: "옥수수", tip: "알갱이가 꽉 차고 탱탱한 것.", kw: ["옥수수"] }, { name: "가지", tip: "기름을 살짝 두르거나 쪄서 무치면 촉촉해요.", kw: ["가지"] }],
    8: [{ name: "고추·꽈리고추", tip: "색이 선명하고 꼭지가 마르지 않은 것.", kw: ["고추", "꽈리고추", "청양고추"] }, { name: "옥수수", tip: "수확 직후 당도가 가장 높아요.", kw: ["옥수수"] }, { name: "가지", tip: "무르지 않고 단단한 것.", kw: ["가지"] }, { name: "감자", tip: "보관 시 햇빛을 피해 서늘한 곳에 두세요.", kw: ["감자"] }],
    9: [{ name: "버섯(느타리·표고)", tip: "갓이 너무 피지 않고 갓 안쪽이 하얀 것.", kw: ["버섯", "표고", "느타리"] }, { name: "고구마", tip: "햇고구마는 쪄 먹거나 구워 먹기 좋아요.", kw: ["고구마"] }, { name: "무", tip: "가을무는 단맛이 올라 국·조림에 좋아요.", kw: ["무"] }, { name: "배추", tip: "속이 알차고 묵직한 것.", kw: ["배추"] }],
    10: [{ name: "무·배추", tip: "가을 채소는 맛과 식감이 가장 안정적이에요.", kw: ["무", "배추"] }, { name: "단호박·고구마", tip: "껍질에 상처가 없고 묵직한 것.", kw: ["단호박", "고구마"] }, { name: "버섯", tip: "향이 살아 있어 볶음·전골·찌개에 좋아요.", kw: ["버섯"] }, { name: "당근", tip: "주황빛이 선명하고 잔뿌리가 적은 것.", kw: ["당근"] }],
    11: [{ name: "배추·무", tip: "김장철 대표 채소, 국·찜·조림 활용도가 높아요.", kw: ["배추", "무"] }, { name: "시금치", tip: "추위를 겪으며 단맛이 더해져요.", kw: ["시금치"] }, { name: "대파", tip: "육수와 볶음 요리에 향을 더해 줘요.", kw: ["대파"] }, { name: "콩나물", tip: "아삭한 식감을 살려 찌개·무침에 쓰세요.", kw: ["콩나물"] }],
    12: [{ name: "무·시금치", tip: "겨울철 국물 요리와 나물 반찬에 제격이에요.", kw: ["무", "시금치"] }, { name: "배추", tip: "얼큰한 찌개나 겉절이·찜에 잘 어울려요.", kw: ["배추"] }, { name: "고구마", tip: "간식·식사 대용으로 활용하기 좋아요.", kw: ["고구마"] }, { name: "브로콜리", tip: "송이가 단단하고 진한 초록색인 것.", kw: ["브로콜리"] }]
  };
  const recipes = typeof RECIPES !== "undefined" && Array.isArray(RECIPES) ? RECIPES : [];
  let activeMonth = new Date().getMonth() + 1; let selectedItem = null;
  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = t => { if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); const dark = t === "dark" || (!t && window.matchMedia?.("(prefers-color-scheme: dark)").matches); if (themeBtn) themeBtn.textContent = dark ? "☀️" : "🌙"; };
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}
  themeBtn?.addEventListener("click", () => { const cur = document.documentElement.getAttribute("data-theme"); const dark = cur === "dark" || (!cur && window.matchMedia?.("(prefers-color-scheme: dark)").matches); const next = dark ? "light" : "dark"; try { localStorage.setItem(THEME_KEY, next); } catch {} applyTheme(next); });
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function render() {
    const items = SEASON_MAP[activeMonth] || [];
    if (!selectedItem || !items.some(i => i.name === selectedItem.name)) selectedItem = items[0] || null;
    document.getElementById("snTitle").textContent = `${activeMonth}월 제철 재료`;
    document.getElementById("monthBar").innerHTML = Array.from({ length: 12 }, (_, idx) => { const m = idx + 1; return `<button type="button" role="tab" aria-selected="${m === activeMonth}" data-m="${m}">${m}월</button>`; }).join("");
    document.getElementById("itemGrid").innerHTML = items.map(it => { const active = selectedItem && selectedItem.name === it.name; return `<button type="button" class="sn-card${active ? " active" : ""}" data-item="${esc(it.name)}"><div class="sn-card-top"><span>${esc(it.name)}</span><span>→</span></div><small>${esc(it.tip)}</small></button>`; }).join("");
    const kws = selectedItem ? selectedItem.kw.map(k => k.toLowerCase()) : [];
    const matched = recipes.filter(r => (r.ingredients || []).some(ing => kws.some(k => String(ing.name || "").toLowerCase().includes(k))));
    document.getElementById("matchTitle").textContent = selectedItem ? `'${selectedItem.name}'이 들어간 레시피` : "추천 레시피";
    document.getElementById("matchCount").textContent = `${matched.length}개`;
    document.getElementById("matchGrid").innerHTML = matched.length ? matched.slice(0, 12).map(r => `<a class="sn-rec-item" href="../"><span style="font-size:1.3rem;">${esc(r.emoji || "🍽")}</span><span>${esc(r.title)}</span></a>`).join("") : `<p class="sn-count">해당 재료가 포함된 레시피가 아직 없어요.</p>`;
  }
  document.getElementById("monthBar")?.addEventListener("click", e => { const btn = e.target.closest("[data-m]"); if (!btn) return; activeMonth = Number(btn.dataset.m); render(); });
  document.getElementById("itemGrid")?.addEventListener("click", e => { const card = e.target.closest("[data-item]"); if (!card) return; const items = SEASON_MAP[activeMonth] || []; selectedItem = items.find(i => i.name === card.dataset.item) || null; render(); });
  render();
})();

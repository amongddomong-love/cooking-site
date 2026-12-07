// Spelling Bee — 초등 필수 추천 단어장 팩 1클릭 불러오기 (2026-12-07)
(() => {
  const STATE_KEY = "spelling.state";
  const PACKS = [
    { id: "pack-school", title: "🏫 학교와 교실 필수 단어 (10)", words: [{ w: "school", ko: "학교" }, { w: "teacher", ko: "선생님" }, { w: "friend", ko: "친구" }, { w: "pencil", ko: "연필" }, { w: "eraser", ko: "지우개" }, { w: "notebook", ko: "공책" }, { w: "desk", ko: "책상" }, { w: "chair", ko: "의자" }, { w: "library", ko: "도서관" }, { w: "homework", ko: "숙제" }] },
    { id: "pack-animals", title: "🐾 동물 친구들 (10)", words: [{ w: "rabbit", ko: "토끼" }, { w: "tiger", ko: "호랑이" }, { w: "elephant", ko: "코끼리" }, { w: "giraffe", ko: "기린" }, { w: "monkey", ko: "원숭이" }, { w: "penguin", ko: "펭귄" }, { w: "dolphin", ko: "돌고래" }, { w: "turtle", ko: "거북이" }, { w: "butterfly", ko: "나비" }, { w: "puppy", ko: "강아지" }] },
    { id: "pack-food", title: "🍎 음식과 과일 (10)", words: [{ w: "apple", ko: "사과" }, { w: "banana", ko: "바나나" }, { w: "orange", ko: "오렌지" }, { w: "strawberry", ko: "딸기" }, { w: "bread", ko: "빵" }, { w: "cheese", ko: "치즈" }, { w: "water", ko: "물" }, { w: "milk", ko: "우유" }, { w: "breakfast", ko: "아침밥" }, { w: "cookie", ko: "쿠키" }] },
    { id: "pack-weather", title: "🌦 날씨와 계절 (10)", words: [{ w: "spring", ko: "봄" }, { w: "summer", ko: "여름" }, { w: "autumn", ko: "가을" }, { w: "winter", ko: "겨울" }, { w: "sunny", ko: "맑은" }, { w: "cloudy", ko: "흐린" }, { w: "rainy", ko: "비 오는" }, { w: "snowy", ko: "눈 오는" }, { w: "windy", ko: "바람 부는" }, { w: "rainbow", ko: "무지개" }] },
    { id: "pack-actions", title: "😊 감정과 기본 동작 (10)", words: [{ w: "happy", ko: "행복한" }, { w: "excited", ko: "신나는" }, { w: "brave", ko: "용감한" }, { w: "kind", ko: "친절한" }, { w: "smile", ko: "미소 짓다" }, { w: "listen", ko: "듣다" }, { w: "write", ko: "쓰다" }, { w: "study", ko: "공부하다" }, { w: "share", ko: "나누다" }, { w: "together", ko: "함께" }] }
  ];

  const actions = document.querySelector(".header-actions");
  if (!actions) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ghost";
  btn.innerHTML = `📚<span class="label"> 추천 팩</span>`;
  btn.setAttribute("aria-label", "추천 단어장 불러오기");
  actions.prepend(btn);

  const dlg = document.createElement("dialog");
  dlg.className = "sp-sheet";
  dlg.setAttribute("aria-label", "추천 단어장 팩");
  document.body.appendChild(dlg);

  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  function openPackModal() {
    dlg.innerHTML = `
      <article style="padding:20px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h2 style="margin:0;font-size:1.15rem;">📚 초등 추천 단어장 팩</h2>
          <button type="button" class="ghost icon" data-close>✕</button>
        </div>
        <p class="muted small" style="margin:0 0 14px;">원하는 테마를 누르면 현재 선택된 아이의 단어장에 바로 추가됩니다.</p>
        <div style="display:grid;gap:10px;">
          ${PACKS.map(p => `
            <button type="button" class="big" data-add-pack="${p.id}" style="justify-content:space-between;width:100%;font-size:.98rem;min-height:52px;">
              <span>${p.title}</span>
              <span style="font-size:.82rem;color:var(--accent-ink);">+ 추가</span>
            </button>
          `).join("")}
        </div>
      </article>
    `;
    if (typeof dlg.showModal === "function") dlg.showModal();
  }

  btn.addEventListener("click", openPackModal);
  dlg.addEventListener("click", e => {
    if (e.target === dlg || e.target.closest("[data-close]")) { dlg.close(); return; }
    const pick = e.target.closest("[data-add-pack]");
    if (!pick) return;
    const pack = PACKS.find(p => p.id === pick.dataset.addPack);
    if (!pack) return;
    try {
      const raw = localStorage.getItem(STATE_KEY);
      const state = raw ? JSON.parse(raw) : null;
      if (!state || !state.kid) { alert("먼저 아이 프로필을 선택(또는 생성)해 주세요!"); return; }
      state.lists = state.lists || [];
      state.lists.unshift({ id: "pack_" + Date.now().toString(36), kid: state.kid, title: pack.title, date: today(), testDate: "", words: pack.words.map(x => ({ ...x })) });
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      dlg.close();
      location.reload();
    } catch { alert("단어장 저장에 실패했습니다."); }
  });
})();

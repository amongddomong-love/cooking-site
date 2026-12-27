// 공통 상단 섹션 내비게이션 (2026-12-07)
// 새 섹션은 아래 SECTIONS 배열에 한 줄만 추가하면 모든 페이지에 반영됩니다.
(() => {
  const SECTIONS = [
    { key: "home",      icon: "🏠", name: "홈",     path: "home/",       group: "홈" },
    { key: "cooking",   icon: "🍳", name: "요리",   path: "",            group: "먹기" },
    { key: "meal",      icon: "🗓", name: "식단",   path: "meal/",       group: "먹기" },
    { key: "season",    icon: "🌿", name: "제철",   path: "season/",     group: "먹기" },
    { key: "home-care", icon: "🧹", name: "살림",   path: "home-care/",  group: "생활" },
    { key: "english",   icon: "🗣", name: "영어",   path: "english/",    group: "배우기" },
    { key: "reading",   icon: "📖", name: "독서",   path: "reading/",    group: "배우기" },
    { key: "philo",     icon: "🕉", name: "철학",   path: "philosophy/", group: "배우기" },
    { key: "admission", icon: "🎓", name: "입시",   path: "admission/",  group: "배우기" },
    { key: "startup",   icon: "🏪", name: "창업",   path: "startup/",    group: "일·돈" },
    { key: "money",     icon: "🧮", name: "금융",   path: "money/",      group: "일·돈" },
    { key: "webtoon",   icon: "📱", name: "웹툰",   path: "webtoon/",    group: "몸·취미" },
    { key: "golf",      icon: "⛳", name: "골프",   path: "golf/",       group: "몸·취미" },
    { key: "body",      icon: "🧘", name: "몸풀기", path: "body/",       group: "몸·취미" },
    { key: "diablo2",   icon: "⚔️", name: "디아블로2", path: "diablo2/", group: "몸·취미" },
  ];

  const nav = document.querySelector("nav.site-switch");
  if (!nav) return;

  const scriptEl = document.currentScript || document.querySelector('script[src*="nav.js"]');
  const src = scriptEl ? (scriptEl.getAttribute("src") || "") : "";
  const match = src.match(/^((?:\.\.\/)+)/);
  const base = match ? match[1] : "";

  const cleanPath = location.pathname.replace(/\/index\.html$/i, "/");
  const current =
    SECTIONS.find(s => s.path && cleanPath.includes("/" + s.path)) ||
    SECTIONS.find(s => !s.path) ||
    SECTIONS[0];

  const hrefOf = s => (s.path ? base + s.path : (base || "./"));

  nav.innerHTML =
    SECTIONS.map(s => {
      const isCur = s.key === current.key;
      const href = isCur ? "./" : hrefOf(s);
      return `<a href="${href}"${isCur ? ' aria-current="page"' : ""}>${s.icon}<span> ${s.name}</span></a>`;
    }).join("") +
    `<button type="button" class="nav-more" aria-haspopup="dialog" aria-controls="navSheet" aria-label="전체 메뉴 열기">☰ 전체</button>`;

  const groups = [];
  SECTIONS.forEach(s => {
    let g = groups.find(item => item.name === s.group);
    if (!g) {
      g = { name: s.group, items: [] };
      groups.push(g);
    }
    g.items.push(s);
  });

  const dlg = document.createElement("dialog");
  dlg.id = "navSheet";
  dlg.className = "nav-sheet";
  dlg.setAttribute("aria-label", "전체 섹션 메뉴");
  dlg.innerHTML = `
    <div class="nav-sheet-head">
      <strong>전체 메뉴</strong>
      <button type="button" class="ghost icon nav-sheet-close" aria-label="닫기">✕</button>
    </div>
    <div class="nav-sheet-body">
      ${groups.map(g => `
        <section class="nav-group">
          <h3>${g.name}</h3>
          <div class="nav-group-grid">
            ${g.items.map(s => {
              const isCur = s.key === current.key;
              const href = isCur ? "./" : hrefOf(s);
              return `<a class="nav-item" href="${href}"${isCur ? ' aria-current="page"' : ""}>
                <span class="nav-item-icon" aria-hidden="true">${s.icon}</span>
                <span class="nav-item-name">${s.name}</span>
              </a>`;
            }).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;
  document.body.appendChild(dlg);

  const openBtn = nav.querySelector(".nav-more");
  const closeBtn = dlg.querySelector(".nav-sheet-close");

  // PC: 메뉴가 넘칠 때만 '☰ 전체'를 오른쪽 끝에 고정하고, 현재 섹션이 보이게 옮긴다 (2026-12-23)
  const fitNav = () => {
    openBtn.style.cssText = "";
    // 넓은 화면에서는 메뉴만 줄고, 제목·오른쪽 버튼은 눌리지 않게 한다
    const wide = window.innerWidth > 560;
    nav.style.minWidth = wide ? "0" : "";
    nav.style.margin = wide ? "0 10px" : "";
    [...nav.parentElement.children].forEach(el => {
      if (el !== nav) { el.style.flex = wide ? "none" : ""; el.style.whiteSpace = wide ? "nowrap" : ""; }
    });
    if (window.innerWidth <= 560 || nav.scrollWidth <= nav.clientWidth + 1) return;
    openBtn.style.cssText = "display:block;flex:none;position:sticky;right:0;background:var(--surface);box-shadow:-6px 0 10px rgba(0,0,0,.12)";
    const cur = nav.querySelector('[aria-current="page"]');
    if (cur) nav.scrollLeft = cur.offsetLeft - nav.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  };
  fitNav();
  window.addEventListener("resize", fitNav);

  openBtn.addEventListener("click", () => {
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  });
  closeBtn.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => {
    if (e.target === dlg) dlg.close();
  });
})();

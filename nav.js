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
    { key: "golf",      icon: "⛳", name: "골프",   path: "golf/",       group: "몸·취미" },
    { key: "body",      icon: "🧘", name: "몸풀기", path: "body/",       group: "몸·취미" },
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

  openBtn.addEventListener("click", () => {
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  });
  closeBtn.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => {
    if (e.target === dlg) dlg.close();
  });
})();

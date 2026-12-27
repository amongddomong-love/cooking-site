// 홈 허브 로직 (2026-12-07) — 각 섹션 localStorage 읽기 전용 + 공통 다크모드
(() => {
  const THEME_KEY = "cooking.theme";

  const readJSON = (key, fallback = null) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = theme => {
    if (theme === "dark" || theme === "light") document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
    const isDark =
      theme === "dark" ||
      (!theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (themeBtn) themeBtn.textContent = isDark ? "☀️" : "🌙";
  };

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const isDark =
        cur === "dark" ||
        (!cur && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      const next = isDark ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      applyTheme(next);
    });
  }

  const dateEl = document.getElementById("hubDate");
  if (dateEl) {
    const now = new Date();
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    dateEl.textContent = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${days[now.getDay()]})`;
  }

  function getCookingResume() {
    const favs = readJSON("cooking.favorites", []);
    const missions = readJSON("cooking.missions", {});
    const favCount = Array.isArray(favs) ? favs.length : 0;
    const missionCount = missions && typeof missions === "object"
      ? Object.values(missions).filter(v => Array.isArray(v) && v.length >= 3).length
      : 0;
    if (favCount || missionCount) return `즐겨찾기 ${favCount}개 · 기초 미션 ${missionCount}/15 완료`;
    return "레시피 117개 · 기초 미션 15단계 둘러보기";
  }

  function getMealResume() {
    const plan = readJSON("meal.plan", null);
    if (plan && plan.days) {
      let cnt = 0;
      Object.values(plan.days).forEach(d => {
        cnt += (d.am?.length || 0) + (d.pm?.length || 0);
      });
      if (cnt > 0) return `이번 주 식단 ${cnt}끼 구성됨 · 장보기 확인`;
    }
    return "7일 아침·저녁 식단표 & 자동 장보기 목록";
  }

  function getHouseResume() {
    const cycles = readJSON("house.cycles", null);
    if (Array.isArray(cycles) && cycles.length) return `정기 교체 ${cycles.length}개 항목 관리 중`;
    return "분리수거 요일 · 정기 교체 · 공과금 체크";
  }

  function getEnglishResume() {
    const st = readJSON("english.state", null);
    if (!st || typeof st !== "object") return "Lesson · Role Play · 스펠링 시작하기";
    const done = Array.isArray(st.completedLessons)
      ? st.completedLessons.length
      : (st.lessons && typeof st.lessons === "object" ? Object.keys(st.lessons).length : 0);
    const streak = st.streak || 0;
    if (done || streak) return `학습 진행 ${done} Lesson${streak ? ` · ${streak}일 연속` : ""}`;
    return "오늘의 업무영어 Mission 이어 하기";
  }

  function getStartupResume() {
    const prefs = readJSON("startup.prefs", null);
    if (prefs && typeof prefs === "object" && Object.keys(prefs).length > 0) {
      const area = prefs.region || prefs.area || prefs.gu || "";
      const biz = prefs.biz || prefs.category || "";
      const label = [area, biz].filter(Boolean).join(" · ");
      return label ? `최근 조건: ${label}` : "저장된 창업 조건으로 이어 보기";
    }
    return "경매 상가 · 수익·손익분기(BEP) 계산";
  }

  function getPhiloResume() {
    let noteCount = 0;
    let hasProgress = false;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith("philo.")) continue;
        hasProgress = true;
        if (k.includes("note")) {
          const val = readJSON(k, null);
          if (Array.isArray(val)) noteCount += val.length;
          else if (val && typeof val === "object") noteCount += Object.keys(val).length;
        }
      }
    } catch {}
    if (noteCount > 0) return `숙고 노트 ${noteCount}개 기록됨 · 오늘의 구절 읽기`;
    if (hasProgress) return "우파니샤드·스토아·도덕경 여정 이어 가기";
    return "오늘의 구절 · 12단계 명상 여정 시작하기";
  }

  function getGolfResume() {
    let hasAuth = false;
    try { hasAuth = !!localStorage.getItem("golf.auth"); } catch {}
    return hasAuth ? "잠금 해제 기록 있음 · 라운드·연습 노트 열기" : "라운드·연습 노트 & 티오프 전 루틴";
  }

  function getWebtoonResume() {
    let n = 0;
    try { n = Object.keys((JSON.parse(localStorage.getItem("webtoon.v1") || "{}")).last || {}).length; } catch {}
    return n ? `보던 작품 ${n}편 · 이어서 읽기` : "오늘 요일 웹툰 보기";
  }

  function getDiabloResume() {
    let n = 0;
    try { n = Object.keys(JSON.parse(localStorage.getItem("d2.route") || "{}")).length; } catch {}
    return n ? `진행표 ${n}단계 완료 · 이어서 하기` : "직업 고르고 진행표 시작하기";
  }

  const CARDS = [
    { icon: "🍳", name: "오늘 뭐 먹지 (요리)", group: "먹기", href: "../", desc: "한식·양식·이색·샐러드마스터 레시피와 쿠킹 모드", resume: getCookingResume() },
    { icon: "🗓", name: "이번 주 식단", group: "먹기", href: "../meal/", desc: "7일 식단표, 인분별 재료 자동 합산 장보기, 인쇄", resume: getMealResume() },
    { icon: "🌿", name: "제철 식재료 달력", group: "먹기", href: "../season/", desc: "월별 제철 채소·수산물과 관련 레시피 바로가기", resume: `${new Date().getMonth() + 1}월 제철 재료 확인하기` },
    { icon: "🧹", name: "우리집 살림판", group: "생활", href: "../home-care/", desc: "분리수거 요일, 정기 교체 알림, 공과금, 준비물", resume: getHouseResume() },
    { icon: "🧮", name: "생활 금융 계산기", group: "일·돈", href: "../money/", desc: "대출 상환표, 예·적금 세후 만기액, 중도상환, 환전", resume: "직접 입력하는 대출·적금·환전 시뮬레이터" },
    { icon: "🏪", name: "창업 지도", group: "일·돈", href: "../startup/", desc: "경매 상가 물건, 업종별 수익·손익분기(BEP) 계산", resume: getStartupResume() },
    { icon: "🗣", name: "Business English Coach", group: "배우기", href: "../english/", desc: "금융·ALM 업무영어 Lesson, 복습, Role Play, 스펠링", resume: getEnglishResume() },
    { icon: "🎓", name: "입시 모니터", group: "배우기", href: "../admission/", desc: "대입 일정 D-day, 2028 통합수능, 성적 기록·수시/정시 판단, 출처 점검", resume: "다음 일정과 점검할 입시 정보 확인하기" },
    { icon: "📖", name: "가족 독서 기록장", group: "배우기", href: "../reading/", desc: "가족 구성원별 읽은 책, 별점, 한 줄 감상 책장", resume: "읽은 책과 한 줄 감상 기록하기" },
    { icon: "🕉", name: "우파니샤드 · 철학 산책", group: "배우기", href: "../philosophy/", desc: "오늘의 구절, 우파니샤드·스토아·도덕경·니체", resume: getPhiloResume() },
    { icon: "📱", name: "웹툰 연재", group: "몸·취미", href: "../webtoon/", desc: "요일별 창작 웹툰, 이어보기, 관심 작품", resume: getWebtoonResume() },
    { icon: "⛳", name: "AI Golf Coach", group: "몸·취미", href: "../golf/", desc: "라운드 스코어·연습 기록과 라운드 전 루틴 체크", resume: getGolfResume() },
    { icon: "🧘", name: "하루 10분 몸풀기", group: "몸·취미", href: "../body/", desc: "골프 전·허리·목어깨·취침 전 스트레칭 타이머", resume: "오늘 10분 스트레칭 루틴 시작하기" },
    { icon: "⚔️", name: "디아블로2 레저렉션 공략", group: "몸·취미", href: "../diablo2/", desc: "직업별 스킬트리, 따라 하는 진행표, 룬워드·파밍·엔드게임", resume: getDiabloResume() },
  ];

  const grid = document.getElementById("hubGrid");
  if (!grid) return;

  grid.innerHTML = CARDS.map(c => `
    <a class="hub-card" href="${c.href}">
      <div class="hub-card-top">
        <div class="hub-card-title">
          <span class="hub-icon" aria-hidden="true">${c.icon}</span>
          <h2>${c.name}</h2>
        </div>
        <span class="hub-group">${c.group}</span>
      </div>
      <p class="hub-desc">${c.desc}</p>
      <div class="hub-resume"><b>이어 하기</b>${c.resume}</div>
    </a>
  `).join("");
})();

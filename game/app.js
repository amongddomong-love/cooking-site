// 게임 소개 화면 (2026-12-23)
(() => {
  const THEME_KEY = "cooking.theme", DONE_KEY = "game.done", PAD_KEY = "game.pad";
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let done = load(DONE_KEY, {}), pad = load(PAD_KEY, 0), pick = "all";

  /* 테마 (다른 섹션과 같은 키) */
  const themeBtn = $("#themeBtn");
  const isDark = t => t === "dark" || (t !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  const applyTheme = t => {
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = isDark(t) ? "☀️" : "🌙";
  };
  let theme = null; try { theme = localStorage.getItem(THEME_KEY); } catch {}
  applyTheme(theme);
  themeBtn.addEventListener("click", () => {
    theme = isDark(theme) ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
    applyTheme(theme);
  });

  const pairs = l => `<dl class="d2-pairs">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
  const ul = l => `<ul class="d2-list">${l.map(x => `<li>${x}</li>`).join("")}</ul>`;

  const PICKS = [["all", "전체"], ["switch", "닌텐도 스위치"], ["pc", "PC"], ["easy", "느긋하게"], ["family", "가족과 함께"], ["fight", "승부·도전"]];

  function list() {
    const d2 = { id: "diablo2", href: "../diablo2/", name: "디아블로2 레저렉션", color: "#a3262a", genre: "액션 RPG", plat: "PC · 스위치 · 콘솔", one: "괴물을 잡고 장비를 모으는 재미의 원조. 직업별 스킬트리와 43단계 진행표, 단계별 영상까지 갖춘 상세 공략입니다.", pick: ["switch", "pc", "fight"] };
    const l = [d2, ...GAMES].filter(g => pick === "all" || g.pick.includes(pick));
    return `<div class="d2-head"><h1>무슨 게임 할까</h1><p>처음 시작하는 분이 첫날부터 헤매지 않도록, 게임마다 시작 순서와 조작, 흔한 실수를 정리했습니다.</p></div>
      <div class="chips" role="group" aria-label="고르는 기준">${PICKS.map(([k, n]) => `<button class="chip" data-pick="${k}" aria-pressed="${pick === k}">${n}</button>`).join("")}</div>
      <div class="g-list">${l.map(g => `<a class="g-card" style="--c:${g.color}" href="${g.href || "#" + g.id}"><h2>${g.name}</h2><p>${g.one}</p><p class="g-meta">${g.genre} · ${g.plat}</p></a>`).join("")}</div>`;
  }

  function game(g) {
    const n = Math.min(pad, g.keys.length - 1), k = g.keys[n];
    return `<section class="g-top" style="--c:${g.color}"><h1>${g.name} <small>${g.en}</small></h1><p>${g.intro}</p>
        <dl>${[["장르", g.genre], ["기기", g.plat], ["인원", g.play], ["한 판", g.time], ["난이도", g.hard]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>
      <div class="g-fit"><div><h3>이런 분께 맞습니다</h3>${ul(g.good)}</div><div><h3>이런 점은 알고 시작하세요</h3>${ul(g.bad)}</div></div>
      <section><h2>처음이라면 이 순서로</h2><ol class="g-steps">${g.steps.map(([t, d, c], i) => `<li><label><input type="checkbox" data-step="${g.id}.${i}" ${done[g.id + "." + i] ? "checked" : ""}><span><b>${t}</b><small>${d}</small></span></label>${GameUI.clips(c)}</li>`).join("")}</ol></section>
      <section><h2>기본 조작</h2>${g.keys.length > 1 ? `<div class="chips" role="group" aria-label="기기">${g.keys.map((x, i) => `<button class="chip" data-pad="${i}" aria-pressed="${i === n}">${x[0]}</button>`).join("")}</div>` : `<p class="d2-note">${k[0]} 기준</p>`}
        <div class="d2-keys g-keys"><dl>${k[1].map(([a, b]) => `<div><dt><kbd>${a}</kbd></dt><dd>${b}</dd></div>`).join("")}</dl></div><p class="d2-note">처음 설치한 상태의 기본 배치입니다. 게임 설정에서 확인하고 바꿀 수 있습니다.</p></section>
      <section><h2>이것만 알아도 달라집니다</h2>${pairs(g.tips)}</section>
      <section><h2>흔한 실수</h2>${ul(g.miss)}</section>
      <section><h2>익숙해진 다음</h2><p>${g.next}</p></section>`;
  }

  function render(scroll) {
    const key = location.hash.slice(1) || "all", g = GAMES.find(x => x.id === key);
    GameUI.tabs(g ? key : "all");
    $("#view").innerHTML = g ? game(g) : list();
    document.title = (g ? g.name + " 입문" : "게임") + " — 처음 시작하는 유명 게임";
    if (scroll) scrollTo(0, 0);
  }
  addEventListener("hashchange", () => render(true));

  $("#view").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pick) { pick = b.dataset.pick; render(); $(`[data-pick="${pick}"]`)?.focus(); }
    else if (b.dataset.pad) { pad = +b.dataset.pad; save(PAD_KEY, pad); render(); $(`[data-pad="${pad}"]`)?.focus(); }
  });
  $("#view").addEventListener("change", e => {
    const k = e.target.dataset.step; if (!k) return;
    if (e.target.checked) done[k] = 1; else delete done[k];
    save(DONE_KEY, done);
  });
  render();
})();

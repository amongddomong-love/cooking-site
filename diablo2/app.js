// 디아블로2 레저렉션 공략 화면 (2026-12-23)
(() => {
  const THEME_KEY = "cooking.theme", DONE_KEY = "d2.route", RUNE_KEY = "d2.runes", PAD_KEY = "d2.pad";
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let done = load(DONE_KEY, {}), mine = load(RUNE_KEY, []);
  let pad = load(PAD_KEY, "pc");
  let pick = "all", stage = "전체", word = "";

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

  const TABS = [["start", "시작하기"], ["controls", "조작법"], ["class", "직업·스킬트리"], ["route", "따라 하기"], ["rune", "룬워드"], ["farm", "파밍"], ["end", "엔드게임"], ["cube", "용병·큐브"], ["help", "용어·실수"]];

  const head = (t, p) => `<div class="d2-head"><h1>${t}</h1>${p ? `<p>${p}</p>` : ""}</div>`;
  const table = (cols, rows, cls = "") => `<div class="d2-scroll" tabindex="0"><table class="${cls}"><thead><tr>${cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const pairs = list => `<dl class="d2-pairs">${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
  const mark = c => `<span class="d2-mark" style="--c:${c.color}" aria-hidden="true"><i>${c.mark}</i></span>`;
  const tier = t => `<span class="d2-tier t-${t}">${t}</span>`;
  const progress = () => {
    const all = D2.route.reduce((n, r) => n + r.steps.length, 0);
    const ok = D2.route.reduce((n, r) => n + r.steps.filter((_, i) => done[r.id + i]).length, 0);
    return { all, ok, pct: Math.round(ok / all * 100) };
  };

  /* 스위치 휴대 모드 버튼 위치 그림 (직접 그린 도형) */
  const btn = (x, y, t, on) => `<circle cx="${x}" cy="${y}" r="10" class="${on ? "on" : "b"}"/><text x="${x}" y="${y + 4}" class="${on ? "ont" : ""}">${t}</text>`;
  const SWITCH_SVG = `<svg class="d2-switch" viewBox="0 0 360 190" role="img" aria-label="닌텐도 스위치 버튼 위치. 왼쪽에 L, ZL, 왼쪽 스틱, 방향 버튼, 빼기 버튼. 오른쪽에 R, ZR, X, Y, A, B, 오른쪽 스틱, 더하기 버튼">
    <rect x="8" y="3" width="36" height="18" rx="5" class="b"/><text x="26" y="16">ZL</text><rect x="48" y="7" width="30" height="16" rx="5" class="b"/><text x="63" y="19">L</text>
    <rect x="316" y="3" width="36" height="18" rx="5" class="b"/><text x="334" y="16">ZR</text><rect x="282" y="7" width="30" height="16" rx="5" class="b"/><text x="297" y="19">R</text>
    <path d="M84 26H40Q8 26 8 58V154Q8 186 40 186H84Z" class="j"/><path d="M276 26H320Q352 26 352 58V154Q352 186 320 186H276Z" class="j"/>
    <rect x="84" y="26" width="192" height="160" class="j"/><rect x="94" y="36" width="172" height="140" rx="3" class="s"/>
    <text x="180" y="82" class="t">B 공격·대화·줍기</text><text x="180" y="106" class="t">ZL 누르면 두 번째 기술</text><text x="180" y="130" class="t">방향 버튼 = 물약</text>
    <text x="74" y="42">−</text><text x="286" y="42">+</text>
    <circle cx="46" cy="70" r="17" class="b"/><circle cx="46" cy="70" r="9" class="s2"/>${btn(46, 111, "↑")}${btn(26, 131, "←")}${btn(66, 131, "→")}${btn(46, 151, "↓")}
    ${btn(314, 50, "X")}${btn(294, 70, "Y")}${btn(334, 70, "A")}${btn(314, 90, "B", 1)}<circle cx="314" cy="138" r="17" class="b"/><circle cx="314" cy="138" r="9" class="s2"/></svg>`;

  /* ── 화면 ── */
  const VIEWS = {
    start() {
      const g = progress();
      return `<section class="d2-hero"><p class="d2-asof">${D2.asof}</p><h1>다시, 성역으로</h1>
        <p>오랜만에 돌아온 분이 고민 없이 지옥까지 가도록 정리했습니다. 직업을 고르고 진행표를 순서대로 체크하면 됩니다.</p>
        <div class="d2-cta"><a class="d2-btn primary" href="#route">${g.ok ? `이어서 하기 (${g.pct}%)` : "진행표 따라 하기"}</a><a class="d2-btn" href="#class">직업 고르기</a><a class="d2-btn" href="#controls">조작법 보기</a></div></section>
        <section><h2>이것만 지켜도 지옥까지 갑니다</h2><ol class="d2-quick">${D2.quick.map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join("")}</ol></section>
        <section><h2>전체 흐름</h2>${table(["단계", "레벨", "할 일", "넘어가는 기준"], [
          ["보통", "1 → 28", "잠행 갑옷, 고대인의 서약 방패, 2막 용병", "바알 처치 · 저항 40 이상"],
          ["악몽", "27 → 50", "본 빌드로 초기화, 영혼 검, 전승 투구, 용병 통찰", "지옥 벌점을 견딜 저항 여유"],
          ["지옥 진행", "50 → 75", "면역은 피하고 퀘스트 보상 챙기기", "지옥 바알 처치"],
          ["지옥 파밍", "75 → 90+", "한 장소 반복, 공포의 영역, 고급 룬워드", "횃불 · 애니힐러스 · 파괴참"]])}</section>
        <section><h2>예전과 달라진 점</h2>${pairs(D2.changes)}</section>
        <section><h2>출처</h2><ul class="d2-src">${D2.sources.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a></li>`).join("")}</ul>
        <p class="d2-note">기술 배분과 티어는 위 자료를 바탕으로 요약했습니다. 한글 기술·장비 이름은 게임 표기와 다를 수 있어 영문을 함께 적었습니다. 새 시즌이 시작되면 수치가 바뀔 수 있습니다.</p></section>`;
    },

    controls() {
      const ns = pad === "ns", list = ns ? D2.ns : D2.pc;
      const kbd = k => ns ? `<kbd>${k}</kbd>` : k.split(" + ").map(x => `<kbd>${x}</kbd>`).join(" + ");
      return head("조작법", "쓰는 기기를 고르세요. 처음 설치한 상태의 기본 배치이며, 게임 설정에서 바꿀 수 있습니다.")
        + `<div class="chips" role="group" aria-label="기기"><button class="chip" data-pad="pc" aria-pressed="${!ns}">PC 키보드·마우스</button><button class="chip" data-pad="ns" aria-pressed="${ns}">닌텐도 스위치</button></div>
        ${ns ? SWITCH_SVG : ""}
        <div class="d2-keys">${list.map(([t, l]) => `<section><h2>${t}</h2><dl>${l.map(([k, d, n]) => `<div><dt>${kbd(k)}</dt><dd>${d}${n ? `<sup>${n}</sup>` : ""}</dd></div>`).join("")}</dl></section>`).join("")}</div>
        ${ns ? `<p class="d2-note">1) 자료가 하나뿐이라 게임의 조작 설정에서 한 번 확인하세요. 2) 어느 방향이 몇 번째 칸인지는 자료마다 달라, 화면 아래 허리띠에 표시된 방향을 따르세요.</p>` : ""}
        <section><h2>${ns ? "스위치에서" : "PC에서"} 편하게 하는 법</h2>${pairs(ns ? D2.nsTips : D2.pcTips)}</section>
        <section><h2>기술 버튼 추천 배치</h2><p>직업이 달라도 역할별 자리를 고정해 두면 손이 헷갈리지 않습니다.</p>${table(["역할", "예", "PC", "스위치"], D2.slots)}</section>
        <section><h2>화면 읽는 법</h2>${pairs(D2.hud)}</section>`;
    },

    class(id) {
      const c = D2.classes.find(x => x.id === id);
      if (c) return classPage(c);
      const list = D2.classes.filter(x => pick === "all" || x.pick.includes(pick));
      return head("직업 고르기", "카드를 누르면 레벨별 육성표와 완성 스킬트리가 나옵니다.")
        + `<div class="chips" role="group" aria-label="성향">${D2.pickers.map(([k, n]) => `<button class="chip" data-pick="${k}" aria-pressed="${pick === k}">${n}</button>`).join("")}</div>
        <div class="d2-classes">${list.map(c => `<a class="d2-class" href="#class/${c.id}" style="--c:${c.color}">${mark(c)}<div><h2>${c.name} <small>${c.en}</small></h2><p>${c.one}</p><p class="d2-bl">${c.builds.map(b => `${tier(b.tier)}${b.name}`).join("<br>")}</p></div></a>`).join("")}</div>
        <section><h2>맨손으로 시작할 때 티어</h2><p class="d2-note">새 래더를 장비 없이 시작하는 상황 기준입니다. 장비가 갖춰지면 순위가 달라집니다.</p>
        <div class="d2-tiers">${Object.entries(D2.tiers).map(([t, l]) => `<div>${tier(t)}<p>${l.join(" · ")}</p></div>`).join("")}</div></section>`;
    },

    route() {
      const g = progress();
      return head("따라 하기", "위에서부터 하나씩 체크하세요. ‘필수’는 빠뜨리면 나중에 아쉬운 영구 보상이나 핵심 장비입니다.")
        + `<div class="d2-prog"><div class="d2-bar" role="progressbar" aria-label="진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${g.pct}"><i style="width:${g.pct}%"></i></div><b id="progTxt">${g.ok} / ${g.all}</b><button class="d2-btn small" id="resetRoute">처음부터</button></div>`
        + D2.route.map(r => {
          const n = r.steps.filter((_, i) => done[r.id + i]).length, fin = n === r.steps.length;
          return `<details class="d2-act" data-act="${r.id}" ${fin ? "" : "open"}><summary><span class="d2-diff df-${r.id.replace(/\d/, "")}">${r.diff}</span><b>${r.act}</b><span class="d2-lv">레벨 ${r.lv}</span><span class="d2-cnt">${n}/${r.steps.length}</span></summary>
          <ul>${r.steps.map(([t, d, must], i) => `<li><label><input type="checkbox" data-step="${r.id + i}" ${done[r.id + i] ? "checked" : ""}><span><b>${t}</b>${must ? `<em>필수</em>` : ""}<small>${d}</small></span></label></li>`).join("")}</ul></details>`;
        }).join("");
    },

    rune() {
      return head("룬워드", "초반 네 개(잠행 · 고대인의 서약 · 영혼 · 전승)와 용병 통찰부터 만드세요.")
        + `<div class="d2-rules"><b>만들 때 세 가지</b> 일반(흰색·회색) 아이템인지 · 홈 개수가 정확히 같은지 · 룬 순서가 맞는지</div>
        <details class="d2-runes" ${mine.length ? "open" : ""}><summary>내가 가진 룬 고르기 <span id="runeCnt">${mine.length}</span></summary><div class="d2-runegrid">${D2.runes.map((r, i) => `<button data-rune="${r}" aria-pressed="${mine.includes(r)}"><small>${i + 1}</small>${r}<i>${D2.runesEn[i]}</i></button>`).join("")}</div><p class="d2-note">고른 룬으로 만들 수 있는 룬워드가 맨 위로 올라옵니다. 같은 룬이 두 개 이상 필요한 룬워드는 개수를 따로 확인하세요. <button class="d2-btn small" id="runeClear">모두 해제</button></p></details>
        <div class="d2-filter"><input id="rwSearch" type="search" placeholder="이름·룬·부위 검색 (예: 영혼, 용병)" aria-label="룬워드 검색" value="${word.replace(/"/g, "&quot;")}"><div class="chips">${["전체", "초반", "중반", "후반"].map(s => `<button class="chip" data-stage="${s}" aria-pressed="${stage === s}">${s}</button>`).join("")}</div></div>
        <p class="count" id="rwCount"></p><div class="d2-rws" id="rwList"></div>`;
    },

    farm() {
      return head("파밍 장소", "내 빌드가 가장 빨리 도는 한 곳을 정해 반복하세요. ‘85’는 지옥에서 모든 아이템이 나올 수 있는 지역 레벨입니다.")
        + `<div class="d2-farm">${D2.farm.map(([n, w, g, d, t, a]) => `<article><h3>${n}${a ? `<span class="d2-85">${a}</span>` : ""}</h3><p class="d2-where">${w} · ${d}</p><p><b>${g}</b></p><p class="d2-note">${t}</p></article>`).join("")}</div>
        <section><h2>장비 단계별 추천 순서</h2>${table(["상태", "추천 코스", "노리는 것"], [
          ["악몽 · 장비 없음", "백작부인 → 메피스토", "영혼·통찰 룬, 시전 속도 장비"],
          ["지옥 · 룬워드 4개", "메피스토 · 안다리엘 · 구덩이 / 영묘", "할리퀸 관모, 요르단의 반지, 스킬 부적"],
          ["지옥 · 여유 있음", "카우방 · 비전의 성역 · 쿠라스트 하층", "소집·참나무의 심장용 고급 룬"],
          ["지옥 · 완성 단계", "공포의 영역 · 혼돈의 성역 · 세계석 성채", "파괴참, 최종 유니크, 경험치"]])}</section>
        <section><h2>알아 두면 좋은 점</h2><ul class="d2-list">${D2.mfTip.map(t => `<li>${t}</li>`).join("")}</ul></section>`;
    },

    end() {
      return head("엔드게임", "지옥 바알을 잡은 뒤 할 일입니다. 위에서 아래로 갈수록 장비가 더 필요합니다.")
        + `<div class="d2-ends">${D2.end.map(e => `<article><h2>${e.h}</h2><p>${e.p}</p><ul class="d2-list">${e.li.map(l => `<li>${l}</li>`).join("")}</ul></article>`).join("")}</div>
        <section><h2>파괴참 업그레이드 재료</h2><p>잠복하는 파괴 부적에 아래 재료를 더해 호라드림의 함에 넣습니다. 해당 속성의 면역을 깨는 대신 내 저항이 크게 깎입니다(속성 −70%, 마법 −45%, 물리는 받는 피해 +10%).</p>${table(["속성", "룬", "최상급 보석", "세계석 조각"], D2.sunder)}</section>`;
    },

    cube() {
      return head("용병 · 큐브 · 프레임", "")
        + `<section><h2>2막 용병 고르기</h2><p>그레이즈에게 고용합니다. 오라는 난이도에 따라 다르게 나옵니다.</p>${table(["오라", "영문", "고용 난이도", "이럴 때"], D2.mercs)}<h3>용병 장비</h3>${table(["시기", "무기", "갑옷", "투구"], D2.mercGear)}</section>
        <section><h2>자주 쓰는 호라드림의 함 조합</h2>${table(["결과", "재료", "참고"], D2.cube)}</section>
        <section><h2>직업별 시전·회복 구간</h2><p>적힌 수치를 넘길 때만 한 단계 빨라집니다. 70%와 74%는 차이가 없고 75%에서 빨라지는 식입니다.</p>${table(["직업", "시전 속도 구간(%)", "목표", "타격 회복 구간(%)", "목표"], D2.classes.map(c => [c.name, c.fcr, `<b>${c.fcrGoal}</b>`, c.fhr, `<b>${c.fhrGoal}</b>`]))}<p class="d2-note">원소술사의 번개·연쇄 번개는 구간이 따로 있습니다: 7 · 15 · 23 · 35 · 52 · 78 · 117 · 194.</p></section>`;
    },

    help() {
      return head("용어와 흔한 실수", "") + `<section><h2>흔한 실수</h2>${pairs(D2.mistakes)}</section><section><h2>용어</h2>${pairs(D2.terms)}</section>`;
    },
  };

  const skill = ([ko, en, note]) => `<b>${ko}</b> <small>${en}</small>${note ? `<em>${note}</em>` : ""}`;
  function classPage(c) {
    return `<p class="d2-back"><a href="#class">← 직업 목록</a></p>
      <section class="d2-chead" style="--c:${c.color}">${mark(c)}<div><h1>${c.name} <small>${c.en}</small></h1><p>${c.one}</p></div></section>
      <div class="d2-pc"><div><h3>장점</h3><ul class="d2-list">${c.good.map(x => `<li>${x}</li>`).join("")}</ul></div><div><h3>주의할 점</h3><ul class="d2-list">${c.bad.map(x => `<li>${x}</li>`).join("")}</ul></div></div>
      <section><h2>레벨별로 이렇게 찍으세요</h2><ol class="d2-lvl" style="--c:${c.color}">${c.level.map(([l, k, e, n]) => `<li class="${e === "Respec" ? "re" : ""}"><span>${l}</span><div><b>${k}</b>${e === "Respec" ? "" : ` <small>${e}</small>`}${n ? `<p>${n}</p>` : ""}</div></li>`).join("")}</ol></section>
      <section><h2>완성 빌드</h2>${c.builds.map(b => `<article class="d2-build" style="--c:${c.color}"><h3>${tier(b.tier)}${b.name} <small>${b.en}</small></h3><p class="d2-tag">${b.tag}</p>
        <div class="d2-tree"><div><h4>1점만</h4><ul>${b.one.map(s => `<li>${skill(s)}</li>`).join("")}</ul></div><div><h4>위에서부터 20점씩</h4><ol>${b.max.map(s => `<li>${skill(s)}</li>`).join("")}</ol></div></div>
        ${pairs([["능력치", b.stat], ["시작 장비", b.start], ["완성 장비", b.end], ["용병", b.merc], ["사냥터", b.farm]])}
        <h4>싸우는 법</h4><ul class="d2-list">${b.play.map(p => `<li>${p}</li>`).join("")}</ul></article>`).join("")}
        <p class="d2-note">선행 기술은 1점씩 따로 찍어야 합니다. 퀘스트 보상을 모두 받으면 75레벨에 기술 점수가 86점이므로, 뒤쪽 기술은 레벨이 오르면서 천천히 채우면 됩니다.</p></section>
      <section><h2>속도 목표</h2>${pairs([["시전 속도", `<b>${c.fcrGoal}%</b> · 구간 ${c.fcr}`], ["타격 회복", `<b>${c.fhrGoal}%</b> · 구간 ${c.fhr}`]])}</section>`;
  }

  function drawRunewords() {
    const box = $("#rwList"); if (!box) return;
    const q = word.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list = D2.runewords.map(w => {
      const rs = w[2].split(" "), have = rs.filter(r => mine.includes(r)).length;
      return { w, rs, can: have === rs.length };
    }).filter(({ w }) => (stage === "전체" || w[6] === stage) && q.every(k => w.join(" ").toLowerCase().includes(k)))
      .sort((a, b) => b.can - a.can);
    const can = list.filter(x => x.can).length;
    $("#rwCount").textContent = `${list.length}개${mine.length ? ` · 지금 만들 수 있는 것 ${can}개` : ""}`;
    box.innerHTML = list.map(({ w, rs, can }) => `<article class="${can ? "can" : ""}"><h3>${w[0]} <small>${w[1]}</small>${can ? "<em>제작 가능</em>" : ""}</h3>
      <p class="d2-seq">${rs.map(r => `<span class="${mine.includes(r) ? "on" : ""}">${r}</span>`).join("<i>›</i>")}</p>
      <p class="d2-where">${w[3]} ${w[4]}홈 · 레벨 ${w[5]} · ${w[6]}</p><p>${w[8]}</p><p class="d2-note">${w[9]}</p></article>`).join("") || `<p class="empty">찾는 룬워드가 없습니다. 검색어를 줄여 보세요.</p>`;
  }

  /* ── 라우팅·이벤트 ── */
  function render(scroll) {
    const [key, sub] = (location.hash.slice(1) || "start").split("/");
    const k = VIEWS[key] ? key : "start";
    $("#tabs").innerHTML = TABS.map(([t, n]) => `<a href="#${t}"${t === k ? ' aria-current="page"' : ""}>${n}</a>`).join("");
    $("#view").innerHTML = VIEWS[k](sub);
    if (k === "rune") drawRunewords();
    const cur = $("#tabs [aria-current]"), row = $("#tabs");
    if (cur) row.scrollLeft = cur.offsetLeft - row.offsetLeft - (row.clientWidth - cur.offsetWidth) / 2;
    if (scroll) scrollTo(0, 0);
  }
  addEventListener("hashchange", () => render(true));

  $("#view").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pick) { pick = b.dataset.pick; render(); $(`[data-pick="${pick}"]`)?.focus(); }
    else if (b.dataset.pad) { pad = b.dataset.pad; save(PAD_KEY, pad); render(); $(`[data-pad="${pad}"]`)?.focus(); }
    else if (b.dataset.stage) {
      stage = b.dataset.stage;
      document.querySelectorAll("[data-stage]").forEach(x => x.setAttribute("aria-pressed", x.dataset.stage === stage));
      drawRunewords();
    } else if (b.dataset.rune || b.id === "runeClear") {
      const r = b.dataset.rune;
      mine = !r ? [] : mine.includes(r) ? mine.filter(x => x !== r) : [...mine, r];
      save(RUNE_KEY, mine);
      document.querySelectorAll("[data-rune]").forEach(x => x.setAttribute("aria-pressed", mine.includes(x.dataset.rune)));
      $("#runeCnt").textContent = mine.length;
      drawRunewords();
    } else if (b.id === "resetRoute" && confirm("진행 체크를 모두 지울까요?")) { done = {}; save(DONE_KEY, done); render(); }
  });
  $("#view").addEventListener("input", e => { if (e.target.id === "rwSearch") { word = e.target.value; drawRunewords(); } });
  $("#view").addEventListener("change", e => {
    const k = e.target.dataset.step; if (!k) return;
    if (e.target.checked) done[k] = 1; else delete done[k];
    save(DONE_KEY, done);
    const g = progress(), act = e.target.closest("details");
    act.querySelector(".d2-cnt").textContent = `${act.querySelectorAll("input:checked").length}/${act.querySelectorAll("input").length}`;
    $("#progTxt").textContent = `${g.ok} / ${g.all}`;
    $(".d2-bar").setAttribute("aria-valuenow", g.pct);
    $(".d2-bar i").style.width = g.pct + "%";
  });

  render();
})();

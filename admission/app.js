// 입시 모니터 앱 (2026-12-18)
(() => {
  const D = window.ADMISSION_DATA;
  const THEME_KEY = "cooking.theme";
  const K = { scores: "admission.scores", schools: "admission.schools", checked: "admission.checked", keywords: "admission.keywords", events: "admission.events", filter: "admission.filter" };
  const store = {
    get(key, fb) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : structuredClone(fb); } catch { return structuredClone(fb); } },
    set(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} },
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $view = document.getElementById("view");

  // ---------- 테마 ----------
  const themeBtn = document.getElementById("themeBtn");
  const isDarkNow = t => t === "dark" || (!t && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  const applyTheme = t => { if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); if (themeBtn) themeBtn.textContent = isDarkNow(t) ? "☀️" : "🌙"; };
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}
  themeBtn?.addEventListener("click", () => { const next = isDarkNow(document.documentElement.getAttribute("data-theme")) ? "light" : "dark"; try { localStorage.setItem(THEME_KEY, next); } catch {} applyTheme(next); });

  const toastEl = document.getElementById("toast"); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.hidden = false; clearTimeout(tt); tt = setTimeout(() => (toastEl.hidden = true), 2000); };

  // ---------- 날짜 도우미 ----------
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d || 1); };
  const diffDays = s => Math.round((parse(s) - today()) / 86400000);
  const WD = ["일", "월", "화", "수", "목", "금", "토"];
  const fmt = s => { const d = parse(s); return `${d.getFullYear() % 100}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}(${WD[d.getDay()]})`; };
  const todayStr = () => { const d = today(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  function allEvents() {
    const mine = store.get(K.events, []).map(e => ({ ...e, tag: "내 일정", cohort: "내 일정", mine: true }));
    return [...D.SCHEDULE, ...mine].map(e => {
      const start = e.date || (e.month + "-01");
      const end = e.end || (e.month ? lastDay(e.month) : start);
      const s = diffDays(start), en = diffDays(end);
      return { ...e, start, endD: end, state: en < 0 ? "past" : s <= 0 ? "now" : "next", left: s };
    }).sort((a, b) => a.start.localeCompare(b.start));
  }
  function lastDay(ym) { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m, 0); return `${y}-${String(m).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  const whenLabel = e => e.month ? `${e.month.replace("-", ".")} 중` : e.end ? `${fmt(e.date)} ~ ${fmt(e.end).slice(3)}` : fmt(e.date);
  const leftLabel = e => e.state === "past" ? "지남" : e.state === "now" ? "진행 중" : `D-${e.left}`;

  const evRow = e => `<div class="ev ${e.state}">
      <div class="ev-date">${esc(whenLabel(e))}</div>
      <div class="ev-body">${esc(e.title)}<span class="tag ${esc(e.tag)}">${esc(e.tag)}</span>
        <div class="ev-left">${leftLabel(e)}${e.mine ? ` · <button class="btn sm sub" data-del-ev="${esc(e.id)}">삭제</button>` : ""}</div></div>
    </div>`;

  // ---------- 출처 점검 상태 ----------
  function sourceState(src) {
    const checked = store.get(K.checked, {})[src.id];
    if (!checked) return { stale: true, label: "아직 확인 안 함" };
    const ago = -diffDays(checked);
    return ago >= src.every ? { stale: true, label: `${ago}일 전 확인 · 다시 볼 때` } : { stale: false, label: ago === 0 ? "오늘 확인" : `${ago}일 전 확인` };
  }

  // ---------- 성적 판단 ----------
  function judge(rank, total) {
    if (!rank || !total) return null;
    const pct = rank / total * 100;
    const p = pct.toFixed(1);
    if (rank <= 10 || pct <= 3) return { cls: "ok", t: `상위 ${p}% · 수시 노려볼 구간`, d: "내신을 끝까지 관리하고 학교장 추천·면접형 학종을 준비. 수능 최저는 반드시 같이." };
    if (pct <= 10) return { cls: "warn", t: `상위 ${p}% · 둘 다 들고 가는 구간`, d: "2학년 말까지 수시·정시 병행. 10등 안으로 들어가거나, 아니면 정시로 정리." };
    return { cls: "", t: `상위 ${p}% · 정시 중심`, d: "비교과·교양서는 내려놓고 수능에 집중. 한 과목만 강하면 2학년부터 논술 검토." };
  }
  const avgPct = s => { const v = [s.kor, s.math, s.t1, s.t2].map(Number).filter(n => n > 0); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };

  // ---------- 화면 ----------
  const VIEWS = {
    dash() {
      const ev = allEvents();
      const exam = ev.find(e => e.exam && e.state !== "past");
      const upcoming = ev.filter(e => e.state !== "past").slice(0, 5);
      const stale = D.SOURCES.filter(s => sourceState(s).stale).length;
      const scores = store.get(K.scores, []);
      const lastRank = [...scores].reverse().find(s => s.rank && s.total);
      const v = lastRank && judge(+lastRank.rank, +lastRank.total);
      const lastMock = [...scores].reverse().find(s => s.type === "모의고사" && avgPct(s));
      return `
        <h2 class="ad-h">오늘의 입시 현황</h2>
        <p class="ad-sub">데이터 기준일 ${esc(D.asOf)} · 오늘 ${esc(fmt(todayStr()))}</p>
        <div class="ad-grid">
          <section class="ad-card">
            <h3>다음 수능</h3>
            ${exam ? `<div class="dday"><strong>D-${exam.left}</strong><span>${esc(exam.title)} · ${esc(fmt(exam.start))}</span></div>` : `<p class="muted">등록된 수능 일정 없음</p>`}
          </section>
          <section class="ad-card">
            <h3>내 위치</h3>
            ${v ? `<div class="verdict ${v.cls}"><strong>${esc(v.t)}</strong>${esc(v.d)}</div>` : `<p class="muted">성적 기록 탭에 교내 석차를 넣으면 수시·정시 판단이 여기에 뜹니다.</p>`}
            ${lastMock ? `<p class="muted" style="margin:10px 0 0">최근 모의 국·수·탐 평균 백분위 <b>${avgPct(lastMock).toFixed(1)}</b> (${esc(lastMock.date)})</p>` : ""}
          </section>
          <section class="ad-card">
            <h3>점검할 출처</h3>
            <div class="dday"><strong style="color:${stale ? "var(--bad)" : "var(--ok)"}">${stale}</strong><span>/ ${D.SOURCES.length}곳 확인 주기 지남</span></div>
            <div class="row-actions"><a class="btn sm" href="#watch" style="text-decoration:none">정보 점검 열기</a></div>
          </section>
          <section class="ad-card wide">
            <h3>다가오는 일정</h3>
            ${upcoming.map(evRow).join("") || `<p class="empty">예정된 일정 없음</p>`}
          </section>
          <section class="ad-card">
            <h3>2028 대입 핵심 변경</h3>
            <dl class="facts">${D.FACTS.map(f => `<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join("")}</dl>
          </section>
          <section class="ad-card">
            <h3>최근 소식</h3>
            <ul class="upd">${D.UPDATES.slice(0, 5).map(u => `<li><time>${esc(u.date)}</time>${esc(u.text)}</li>`).join("")}</ul>
          </section>
        </div>`;
    },

    schedule() {
      const f = store.get(K.filter, "전체");
      const ev = allEvents().filter(e => f === "전체" || e.cohort === f);
      const cohorts = ["전체", "2027", "2028", "2029", "내 일정"];
      return `
        <h2 class="ad-h">대입 일정</h2>
        <p class="ad-sub">학년도 기준. 2027 = 올해 고3, 2028 = 첫 통합수능</p>
        <div class="chips">${cohorts.map(c => `<button class="chip" data-filter="${c}" aria-pressed="${c === f}">${c}</button>`).join("")}</div>
        <section class="ad-card">${ev.map(evRow).join("") || `<p class="empty">일정 없음</p>`}</section>
        <section class="ad-card" style="margin-top:14px">
          <h3>내 일정 추가</h3>
          <form class="form" id="evForm">
            <label>날짜<input type="date" name="date" required></label>
            <label>끝 (선택)<input type="date" name="end"></label>
            <label style="grid-column: span 2">내용<input name="title" required placeholder="예: 학교 설명회, 학원 레벨테스트"></label>
            <button class="btn">추가</button>
          </form>
        </section>`;
    },

    scores() {
      const scores = store.get(K.scores, []);
      const last = [...scores].reverse().find(s => s.rank && s.total);
      const v = last && judge(+last.rank, +last.total);
      return `
        <h2 class="ad-h">성적 기록</h2>
        <p class="ad-sub">모의고사·내신을 연 8회 적어두고 흐름으로 판단합니다. 백분위는 0~100.</p>
        <section class="ad-card">
          <form class="form" id="scoreForm">
            <label>날짜<input type="date" name="date" value="${todayStr()}" required></label>
            <label>구분<select name="type"><option>모의고사</option><option>내신</option></select></label>
            <label>국어 백분위<input type="number" name="kor" min="0" max="100" step="0.1"></label>
            <label>수학 백분위<input type="number" name="math" min="0" max="100" step="0.1"></label>
            <label>영어 등급<input type="number" name="eng" min="1" max="9"></label>
            <label>탐구1 백분위<input type="number" name="t1" min="0" max="100" step="0.1"></label>
            <label>탐구2 백분위<input type="number" name="t2" min="0" max="100" step="0.1"></label>
            <label>내신 평균등급<input type="number" name="gpa" min="1" max="9" step="0.01"></label>
            <label>교내 석차<input type="number" name="rank" min="1"></label>
            <label>전체 인원<input type="number" name="total" min="1"></label>
            <label style="grid-column: 1 / -1">메모<input name="memo" placeholder="예: 수학 시간 부족, 국어 문학 실수"></label>
            <button class="btn">기록</button>
          </form>
          ${v ? `<div class="verdict ${v.cls}"><strong>${esc(v.t)}</strong>${esc(v.d)}</div>` : ""}
        </section>
        ${scores.length >= 2 ? `<section class="ad-card" style="margin-top:14px"><h3>국·수·탐 평균 백분위 추이</h3><div class="chart">${chart(scores)}</div></section>` : ""}
        <section class="ad-card" style="margin-top:14px">
          <h3>기록 (${scores.length})</h3>
          ${scores.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>날짜</th><th>구분</th><th>국</th><th>수</th><th>영</th><th>탐1</th><th>탐2</th><th>평균</th><th>내신</th><th>석차</th><th></th></tr></thead><tbody>
            ${[...scores].map((s, i) => ({ s, i })).reverse().map(({ s, i }) => `<tr title="${esc(s.memo || "")}"><td>${esc(s.date)}</td><td>${esc(s.type)}</td><td>${esc(s.kor || "-")}</td><td>${esc(s.math || "-")}</td><td>${esc(s.eng || "-")}</td><td>${esc(s.t1 || "-")}</td><td>${esc(s.t2 || "-")}</td><td><b>${avgPct(s) ? avgPct(s).toFixed(1) : "-"}</b></td><td>${esc(s.gpa || "-")}</td><td>${s.rank && s.total ? `${esc(s.rank)}/${esc(s.total)}` : "-"}</td><td><button class="btn sm sub" data-del-score="${i}">삭제</button></td></tr>`).join("")}
          </tbody></table></div>` : `<p class="empty">아직 기록이 없습니다.</p>`}
          <p class="muted" style="font-size:.8rem;margin:10px 0 0">어디가(adiga.kr) 성적 분석에 같은 점수를 넣어 지원 가능 대학을 함께 확인하세요.</p>
        </section>`;
    },

    schools() {
      const list = store.get(K.schools, []);
      const names = new Set(list.map(s => s.name));
      const quick = D.NOTES.schools.go.filter(n => !names.has(n));
      return `
        <h2 class="ad-h">고교 메모</h2>
        <p class="ad-sub">설명회·전화로 물어볼 것을 학교별로 정리합니다.</p>
        <section class="ad-card">
          <form class="form" id="schoolForm">
            <label style="grid-column: span 2">학교 이름<input name="name" required placeholder="예: 휘문고"></label>
            <button class="btn">추가</button>
          </form>
          ${quick.length ? `<div class="chips" style="margin:12px 0 0">${quick.map(n => `<button class="chip" data-quick="${esc(n)}">+ ${esc(n)}</button>`).join("")}</div>` : ""}
        </section>
        <section class="ad-card" style="margin-top:14px">
          ${list.length ? list.map((s, i) => `
            <div class="school">
              <div class="school-head"><b>${esc(s.name)}</b><span class="muted" style="font-size:.8rem">${s.q.filter(q => q.done).length}/${s.q.length} 확인 <button class="btn sm sub" data-del-school="${i}">삭제</button></span></div>
              <ul class="qs">${s.q.map((q, j) => `<li><label><input type="checkbox" data-q="${i}:${j}" ${q.done ? "checked" : ""}><span class="q-text">${esc(q.text)}</span><input type="text" data-a="${i}:${j}" value="${esc(q.a || "")}" placeholder="답변"></label></li>`).join("")}</ul>
              <div class="form"><label style="grid-column:1/-1">메모<textarea data-memo="${i}">${esc(s.memo || "")}</textarea></label></div>
            </div>`).join("") : `<p class="empty">추가한 학교가 없습니다.</p>`}
        </section>`;
    },

    notes() {
      const N = D.NOTES;
      return `
        <h2 class="ad-h">전략 노트</h2>
        <p class="ad-sub"><a href="${esc(N.source.url)}" target="_blank" rel="noopener">입시탐탐 · ${esc(N.source.title)}</a> (${esc(N.source.date)}) 요약</p>
        <div class="ad-grid">
          <section class="ad-card wide"><h3>한 줄 결론</h3><p style="margin:0">${esc(N.core)}</p></section>
          <section class="ad-card wide"><h3>석차별 행동 기준</h3><div class="rules">${N.rules.map(r => `<div class="rule"><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div>`).join("")}</div></section>
          <section class="ad-card"><h3>고교 선택</h3>
            <p class="muted" style="margin:0 0 6px;font-size:.85rem">추천 (강남권 정시 강세)</p><div class="pill-list">${N.schools.go.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div>
            <p class="muted" style="margin:12px 0 6px;font-size:.85rem">말리는 쪽</p><div class="pill-list">${N.schools.caution.map(s => `<span class="pill no">${esc(s)}</span>`).join("")}</div>
            <p style="margin:12px 0 0;font-size:.88rem">${esc(N.schools.exception)}</p>
          </section>
          <section class="ad-card"><h3>중학교 때 할 일</h3><ul class="plain">${N.middle.map(s => `<li>${esc(s)}</li>`).join("")}</ul></section>
          <section class="ad-card"><h3>공부 순서</h3><ul class="plain">${N.study.map(s => `<li>${esc(s)}</li>`).join("")}</ul></section>
        </div>
        <p class="muted" style="font-size:.8rem;margin-top:14px">연사 개인 의견이 많이 섞인 강연입니다. 학교별 수치는 각 학교 공시로 다시 확인하세요.</p>`;
    },

    watch() {
      const kws = store.get(K.keywords, D.KEYWORDS);
      const gnews = q => `https://news.google.com/search?q=${encodeURIComponent(q + " when:7d")}&hl=ko&gl=KR&ceid=KR:ko`;
      const naver = q => `https://search.naver.com/search.naver?where=news&sort=1&query=${encodeURIComponent(q)}`;
      return `
        <h2 class="ad-h">정보 점검</h2>
        <p class="ad-sub">출처마다 확인 주기를 두고, 보고 나면 '확인'을 누르세요. 주기가 지나면 빨간색으로 바뀝니다.</p>
        <section class="ad-card">
          ${D.SOURCES.map(s => { const st = sourceState(s); return `<div class="src">
            <div class="src-main"><a href="${esc(s.url)}" target="_blank" rel="noopener" data-open="${esc(s.id)}">${esc(s.name)} ↗</a><p>${esc(s.what)} · ${s.every}일마다</p></div>
            <span class="state ${st.stale ? "stale" : "fresh"}">${esc(st.label)}</span>
            <button class="btn sm ${st.stale ? "" : "sub"}" data-check="${esc(s.id)}">확인</button>
          </div>`; }).join("")}
        </section>
        <section class="ad-card" style="margin-top:14px">
          <h3>키워드 뉴스</h3>
          <p class="muted" style="margin:0 0 10px;font-size:.85rem">누르면 최근 뉴스 검색이 열립니다 (구글 뉴스는 최근 7일).</p>
          <div class="kw">${kws.map((k, i) => `<span class="chip">${esc(k)} <a href="${gnews(k)}" target="_blank" rel="noopener">구글</a> · <a href="${naver(k)}" target="_blank" rel="noopener">네이버</a> <button class="x" data-del-kw="${i}" aria-label="${esc(k)} 삭제">✕</button></span>`).join("")}</div>
          <form class="form" id="kwForm" style="margin-top:12px">
            <label style="grid-column: span 2">키워드 추가<input name="kw" required placeholder="예: 단대부고 의대"></label>
            <button class="btn">추가</button>
          </form>
        </section>`;
    },
  };

  function chart(scores) {
    const pts = scores.map(s => ({ d: s.date, v: avgPct(s) })).filter(p => p.v != null).sort((a, b) => a.d.localeCompare(b.d));
    if (pts.length < 2) return `<p class="empty">백분위가 있는 기록이 2개 이상 필요합니다.</p>`;
    const W = 600, H = 200, P = 30;
    const lo = Math.max(0, Math.floor(Math.min(...pts.map(p => p.v)) / 10) * 10 - 5), hi = 100;
    const x = i => P + i * (W - 2 * P) / (pts.length - 1);
    const y = v => H - P - (v - lo) / (hi - lo) * (H - 2 * P);
    const path = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="평균 백분위 추이">
      ${[lo, (lo + hi) / 2, hi].map(g => `<line x1="${P}" x2="${W - P}" y1="${y(g)}" y2="${y(g)}" stroke="currentColor" opacity=".12"/><text x="2" y="${y(g) + 4}" font-size="14" fill="currentColor" opacity=".55">${Math.round(g)}</text>`).join("")}
      <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
      ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="var(--accent)"/><text x="${x(i)}" y="${y(p.v) - 9}" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">${p.v.toFixed(1)}</text><text x="${x(i)}" y="${H - 8}" font-size="13" text-anchor="middle" fill="currentColor" opacity=".55">${p.d.slice(2).replace(/-/g, ".")}</text>`).join("")}
    </svg>`;
  }

  // ---------- 라우팅 ----------
  function render() {
    const key = (location.hash || "#dash").slice(1);
    const view = VIEWS[key] ? key : "dash";
    $view.innerHTML = VIEWS[view]();
    document.querySelectorAll(".ad-tabs-row a").forEach(a => { if (a.dataset.view === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });

  // ---------- 이벤트 ----------
  $view.addEventListener("submit", e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    if (e.target.id === "scoreForm") {
      const list = store.get(K.scores, []); list.push(fd); list.sort((a, b) => a.date.localeCompare(b.date)); store.set(K.scores, list); toast("기록했습니다");
    } else if (e.target.id === "evForm") {
      const list = store.get(K.events, []); list.push({ id: Date.now().toString(36), date: fd.date, end: fd.end || undefined, title: fd.title }); store.set(K.events, list); toast("일정 추가");
    } else if (e.target.id === "schoolForm") {
      addSchool(fd.name.trim());
    } else if (e.target.id === "kwForm") {
      const list = store.get(K.keywords, D.KEYWORDS); if (!list.includes(fd.kw.trim())) list.push(fd.kw.trim()); store.set(K.keywords, list);
    }
    render();
  });

  function addSchool(name) {
    if (!name) return;
    const list = store.get(K.schools, []);
    if (list.some(s => s.name === name)) return toast("이미 있는 학교");
    list.push({ name, memo: "", q: D.SCHOOL_QUESTIONS.map(text => ({ text, done: false, a: "" })) });
    store.set(K.schools, list); toast(`${name} 추가`);
  }

  $view.addEventListener("click", e => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.filter) { store.set(K.filter, d.filter); render(); }
    else if (d.delEv) { store.set(K.events, store.get(K.events, []).filter(x => x.id !== d.delEv)); render(); }
    else if (d.delScore != null) { if (!confirm("이 기록을 지울까요?")) return; const l = store.get(K.scores, []); l.splice(+d.delScore, 1); store.set(K.scores, l); render(); }
    else if (d.quick) { addSchool(d.quick); render(); }
    else if (d.delSchool != null) { if (!confirm("이 학교 메모를 지울까요?")) return; const l = store.get(K.schools, []); l.splice(+d.delSchool, 1); store.set(K.schools, l); render(); }
    else if (d.check) { const c = store.get(K.checked, {}); c[d.check] = todayStr(); store.set(K.checked, c); toast("확인 기록"); render(); }
    else if (d.delKw != null) { const l = store.get(K.keywords, D.KEYWORDS); l.splice(+d.delKw, 1); store.set(K.keywords, l); render(); }
  });

  $view.addEventListener("change", e => {
    const d = e.target.dataset;
    if (!d.q && !d.a && d.memo == null) return;
    const l = store.get(K.schools, []);
    if (d.q) { const [i, j] = d.q.split(":").map(Number); l[i].q[j].done = e.target.checked; }
    if (d.a) { const [i, j] = d.a.split(":").map(Number); l[i].q[j].a = e.target.value; }
    if (d.memo != null) l[+d.memo].memo = e.target.value;
    store.set(K.schools, l);
    if (d.q) render();
  });

  render();
})();

// 창업 섹션 실전 확장 (2026-12-07) — BEP 계산기 + 상권 임장 체크리스트
(() => {
  const main = document.querySelector(".su-main");
  if (!main) return;
  const CHECK_KEY = "startup.visit_checks";
  const ITEMS = [
    "주중 점심/저녁 및 주말 유동인구 시간대별 차이 확인",
    "인근 동종 업종(반경 200m 내) 점포 수·영업시간 확인",
    "전용면적 대비 실사용 면적·기둥 위치·층고 점검",
    "배수·환기(덕트)·전기 용량(증설 필요 여부) 확인",
    "권리금·임대료·관리비 외 부가비용(보수·원상복구) 확인"
  ];
  let checked = [];
  try { checked = JSON.parse(localStorage.getItem(CHECK_KEY) || "[]"); } catch {}
  const save = () => { try { localStorage.setItem(CHECK_KEY, JSON.stringify(checked)); } catch {} };
  const box = document.createElement("section");
  box.className = "panel";
  box.style.marginTop = "20px";
  main.appendChild(box);
  const fmt = n => `${Math.round(Number(n) || 0).toLocaleString("ko-KR")}원`;
  function render() {
    const rent = Number(document.getElementById("suRent")?.value || 0);
    const labor = Number(document.getElementById("suLabor")?.value || 0);
    const fixedOther = Number(document.getElementById("suOther")?.value || 0);
    const price = Number(document.getElementById("suPrice")?.value || 0);
    const cogsRate = Number(document.getElementById("suCogs")?.value || 35) / 100;
    const days = Math.max(1, Number(document.getElementById("suDays")?.value || 26));
    const fixedCost = rent + labor + fixedOther;
    const marginPerUnit = price * (1 - cogsRate);
    const bepMonthlyOrders = marginPerUnit > 0 ? Math.ceil(fixedCost / marginPerUnit) : 0;
    const bepDailyOrders = bepMonthlyOrders > 0 ? Math.ceil(bepMonthlyOrders / days) : 0;
    box.innerHTML = `
      <h3 style="margin:0 0 12px;">🧮 간이 손익분기(BEP) 계산 & 현장 임장 체크</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px;">
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">월 임대료(원)<input id="suRent" type="number" min="0" step="100000" value="${rent}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">월 인건비(원)<input id="suLabor" type="number" min="0" step="100000" value="${labor}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">기타 고정비(원)<input id="suOther" type="number" min="0" step="50000" value="${fixedOther}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">평균 객단가(원)<input id="suPrice" type="number" min="0" step="1000" value="${price}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">원가율(%)<input id="suCogs" type="number" min="0" max="95" step="1" value="${Math.round(cogsRate * 100)}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:.82rem;">월 영업일수<input id="suDays" type="number" min="1" max="31" value="${days}" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);"></label>
      </div>
      <p style="margin:0 0 14px;padding:10px 12px;border-radius:10px;background:var(--accent-soft);font-size:.9rem;font-weight:700;">
        월 고정비 ${fmt(fixedCost)} 기준 · 손익분기 약 <strong>${bepDailyOrders}건/일</strong> (월 ${bepMonthlyOrders}건)
      </p>
      <ul style="list-style:none;padding:0;margin:0;display:grid;gap:6px;">
        ${ITEMS.map((txt, idx) => {
          const on = checked.includes(idx);
          return `<li style="display:flex;align-items:center;gap:8px;font-size:.88rem;"><input type="checkbox" data-su-chk="${idx}"${on ? " checked" : ""}><span style="${on ? "text-decoration:line-through;opacity:.65;" : ""}">${txt}</span></li>`;
        }).join("")}
      </ul>
    `;
  }
  render();
  box.addEventListener("input", e => { if (e.target.tagName === "INPUT" && e.target.type === "number") render(); });
  box.addEventListener("change", e => {
    const chk = e.target.closest("[data-su-chk]");
    if (!chk) return;
    const idx = Number(chk.dataset.suChk);
    if (chk.checked && !checked.includes(idx)) checked.push(idx);
    if (!chk.checked) checked = checked.filter(x => x !== idx);
    save(); render();
  });
})();

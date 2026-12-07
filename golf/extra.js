// 골프 섹션 실전 루틴 위젯 (2026-12-07) — localStorage 키: golf.routine
(() => {
  const main = document.querySelector(".g-main");
  if (!main) return;
  const KEY = "golf.routine";
  const ROUTINE = [
    "티오프 40분 전 도착 · 스트레칭 및 하체 활성화",
    "연습장에서 7번 아이언 → 피칭 → 드라이버 순으로 리듬 점검",
    "그린 사이드 칩·퍼팅 거리감(5m · 10m) 3분 체크",
    "파4·파5 티샷 전략: OB·해저드 피한 안전 구역 목표 설정"
  ];
  let done = [];
  try { done = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {} };
  const card = document.createElement("section");
  card.className = "g-card";
  card.style.marginTop = "16px";
  main.appendChild(card);
  function render() {
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:1rem;">⛳ 라운드 전 체크 루틴</h3>
        <button type="button" class="ghost" data-gf-reset style="font-size:.78rem;">초기화</button>
      </div>
      <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;">
        ${ROUTINE.map((txt, i) => {
          const on = done.includes(i);
          return `<li style="display:flex;align-items:center;gap:8px;font-size:.88rem;"><input type="checkbox" data-gf-chk="${i}"${on ? " checked" : ""}><span style="${on ? "text-decoration:line-through;opacity:.65;" : ""}">${txt}</span></li>`;
        }).join("")}
      </ul>
    `;
  }
  render();
  card.addEventListener("change", e => {
    const chk = e.target.closest("[data-gf-chk]");
    if (!chk) return;
    const i = Number(chk.dataset.gfChk);
    if (chk.checked && !done.includes(i)) done.push(i);
    if (!chk.checked) done = done.filter(x => x !== i);
    save(); render();
  });
  card.addEventListener("click", e => { if (e.target.closest("[data-gf-reset]")) { done = []; save(); render(); } });
})();

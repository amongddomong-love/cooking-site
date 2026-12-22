// 우리집 생활 도우미 — 전체 섹션 통합 백업·복원 센터 (2026-12-07)
(() => {
  const main = document.querySelector(".hub-main");
  if (!main) return;

  const GROUPS = [
    { label: "요리", match: k => k.startsWith("cooking.") },
    { label: "식단", match: k => k.startsWith("meal.") },
    { label: "살림", match: k => k.startsWith("house.") },
    { label: "금융", match: k => k.startsWith("money.") },
    { label: "영어", match: k => k === "english.state" },
    { label: "스펠링", match: k => k === "spelling.state" },
    { label: "독서", match: k => k.startsWith("reading.") },
    { label: "몸풀기", match: k => k.startsWith("body.") },
    { label: "디아블로2", match: k => k.startsWith("d2.") },
    { label: "창업", match: k => k.startsWith("startup.") },
    { label: "철학", match: k => k.startsWith("philo.") },
    { label: "입시", match: k => k.startsWith("admission.") },
    { label: "골프루틴", match: k => k === "golf.routine" },
  ];

  const isTargetKey = k => GROUPS.some(g => g.match(k));

  function collectData() {
    const data = {};
    const counts = {};
    GROUPS.forEach(g => { counts[g.label] = 0; });
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !isTargetKey(k)) continue;
        data[k] = localStorage.getItem(k);
        const g = GROUPS.find(item => item.match(k));
        if (g) counts[g.label]++;
      }
    } catch {}
    return { data, counts };
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  const sec = document.createElement("section");
  sec.className = "hub-card";
  sec.style.marginTop = "20px";
  sec.setAttribute("aria-label", "통합 데이터 백업 및 복원");
  main.appendChild(sec);

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "application/json";
  fileInput.hidden = true;
  document.body.appendChild(fileInput);

  function render() {
    const { data, counts } = collectData();
    const totalKeys = Object.keys(data).length;
    const activeLabels = Object.entries(counts)
      .filter(([, n]) => n > 0)
      .map(([name, n]) => `${name} (${n})`)
      .join(" · ");

    sec.innerHTML = `
      <div class="hub-card-top">
        <div class="hub-card-title">
          <span class="hub-icon" aria-hidden="true">💾</span>
          <div>
            <h2>통합 백업 · 복원 센터</h2>
            <p class="hub-desc" style="margin-top:2px;">
              이 브라우저에 저장된 전체 섹션 기록을 파일 하나로 안전하게 보관하거나 다른 기기로 옮길 수 있어요.
            </p>
          </div>
        </div>
      </div>
      <div class="hub-resume" style="white-space:normal;">
        <b>저장 현황</b>${totalKeys ? `총 ${totalKeys}개 기록 — ${activeLabels}` : "아직 저장된 기록이 없습니다."}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:2px;">
        <button type="button" class="ghost" data-bk="export" style="font-weight:700;">⬇ 전체 백업 내보내기 (.json)</button>
        <button type="button" class="ghost" data-bk="import" style="font-weight:700;">⬆ 백업 파일로 복원하기</button>
      </div>
    `;
  }

  sec.addEventListener("click", e => {
    const btn = e.target.closest("[data-bk]");
    if (!btn) return;
    if (btn.dataset.bk === "export") {
      const { data } = collectData();
      const payload = { app: "cooking-site-hub", version: 1, exportedAt: new Date().toISOString(), data };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `life-hub-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    } else if (btn.dataset.bk === "import") {
      fileInput.click();
    }
  });

  fileInput.addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const entries = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : null;
        if (!entries) throw new Error("invalid");
        const validKeys = Object.keys(entries).filter(isTargetKey);
        if (!validKeys.length) {
          alert("복원할 수 있는 섹션 데이터가 파일에 없습니다.");
          return;
        }
        if (!confirm(`총 ${validKeys.length}개 항목을 현재 브라우저에 복원할까요? 기존 기록은 덮어씌워집니다.`)) return;
        validKeys.forEach(k => {
          if (typeof entries[k] === "string") localStorage.setItem(k, entries[k]);
        });
        alert("통합 백업 복원이 완료되었습니다. 화면을 새로고침합니다.");
        location.reload();
      } catch {
        alert("올바른 통합 백업 JSON 파일이 아닙니다.");
      }
      fileInput.value = "";
    };
    reader.readAsText(file);
  });

  render();
})();

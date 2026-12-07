// 가족 독서 기록장 로직 (2026-12-07)
(() => {
  const THEME_KEY = "cooking.theme"; const BOOKS_KEY = "reading.books";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ymNow = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
  let books = []; try { books = JSON.parse(localStorage.getItem(BOOKS_KEY) || "[]"); } catch {}
  const save = () => { try { localStorage.setItem(BOOKS_KEY, JSON.stringify(books)); } catch {} };
  let monthFilter = "all";
  const themeBtn = document.getElementById("themeBtn");
  const applyTheme = t => { if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme"); const dark = t === "dark" || (!t && window.matchMedia?.("(prefers-color-scheme: dark)").matches); if (themeBtn) themeBtn.textContent = dark ? "☀️" : "🌙"; };
  try { applyTheme(localStorage.getItem(THEME_KEY)); } catch {}
  themeBtn?.addEventListener("click", () => { const cur = document.documentElement.getAttribute("data-theme"); const dark = cur === "dark" || (!cur && window.matchMedia?.("(prefers-color-scheme: dark)").matches); const next = dark ? "light" : "dark"; try { localStorage.setItem(THEME_KEY, next); } catch {} applyTheme(next); });
  function render() {
    const months = ["all", ...new Set(books.map(b => b.month).filter(Boolean))];
    document.getElementById("monthChips").innerHTML = months.map(m => `<button type="button" data-m="${esc(m)}" aria-pressed="${m === monthFilter}">${m === "all" ? "전체" : esc(m)}</button>`).join("");
    const list = monthFilter === "all" ? books : books.filter(b => b.month === monthFilter);
    document.getElementById("bookList").innerHTML = list.length ? list.map(b => { const stars = "★".repeat(b.rating || 5) + "☆".repeat(5 - (b.rating || 5)); return `<article class="rd-book"><div class="rd-book-top"><h2>${esc(b.title)}</h2><button type="button" class="rd-del" data-del="${esc(b.id)}" aria-label="삭제">✕</button></div><div class="rd-star">${stars}</div><div class="rd-meta">${esc(b.reader || "가족")} · ${esc(b.month || "")}</div>${b.note ? `<p class="rd-note">${esc(b.note)}</p>` : ""}</article>`; }).join("") : `<p class="rd-sub">아직 기록된 책이 없습니다. 위에서 첫 책을 추가해 보세요.</p>`;
  }
  document.getElementById("bookForm")?.addEventListener("submit", e => { e.preventDefault(); const fd = new FormData(e.target); const title = String(fd.get("title") || "").trim(); if (!title) return; books.unshift({ id: "rd_" + Date.now().toString(36), title, reader: String(fd.get("reader") || "").trim(), rating: Number(fd.get("rating") || 5), note: String(fd.get("note") || "").trim(), month: ymNow() }); save(); e.target.reset(); render(); });
  document.getElementById("monthChips")?.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; monthFilter = b.dataset.m; render(); });
  document.getElementById("bookList")?.addEventListener("click", e => { const b = e.target.closest("[data-del]"); if (!b) return; books = books.filter(x => x.id !== b.dataset.del); save(); render(); });
  document.getElementById("exportBtn")?.addEventListener("click", () => { const blob = new Blob([JSON.stringify(books, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `family-reading-${ymNow()}.json`; a.click(); URL.revokeObjectURL(a.href); });
  const impInput = document.getElementById("importInput");
  document.getElementById("importBtn")?.addEventListener("click", () => impInput?.click());
  impInput?.addEventListener("change", e => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const arr = JSON.parse(String(reader.result)); if (!Array.isArray(arr)) throw new Error("bad"); books = arr; save(); render(); } catch { alert("올바른 독서 백업 파일이 아닙니다."); } impInput.value = ""; }; reader.readAsText(file); });
  render();
})();

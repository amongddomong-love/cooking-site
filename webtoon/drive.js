// 구글 드라이브 웹툰 읽기 — 서버·API 키 없이 공개 구글시트(목록)와 공개 그림 주소만 쓴다 (2026-12-27)
// 시트 한 줄 = 이름(A) · 조각(B, 앞뒤 ~) · 차례(C). 큰 JSON 은 여러 줄로 나뉘어 있다.
const WT = (() => {
  const SRC = window.WEBTOON_SOURCE || {};
  const read = async (sheet, key) => {
    if (!sheet) throw new Error("시트 번호 없음");
    const tq = encodeURIComponent(`select B where A='${key}' order by C`);
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${sheet}/gviz/tq?tqx=out:json&headers=0&tq=${tq}`, { credentials: "omit" });
    if (!r.ok) throw new Error(`시트 ${r.status}`);
    const t = await r.text(), d = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
    const rows = d.table ? d.table.rows : [];
    if (d.status === "error" || !rows.length) throw new Error("시트에 없음");
    return JSON.parse(rows.map(x => x.c[0].v.slice(1, -1)).join(""));
  };
  let bk = null;
  const backup = () => (bk ||= fetch("data/backup.json", { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error("사본 없음"); return r.json(); }));
  return {
    list: () => read(SRC.list, "list").then(d => { if (!Array.isArray(d.works)) throw 0; return d; }).catch(() => backup().then(b => b.list)),
    cuts: (id, no) => read(SRC.list, `ep:${id}:${no}`).catch(() => backup().then(b => { const c = b.cuts[`${id}:${no}`]; if (!c) throw 0; return c; })),
    progress: () => read(SRC.progress, "progress"),
    movies: () => read(SRC.movies, "movies").then(a => Array.isArray(a) ? a : []).catch(() => []),   // 못 읽으면 웹툰만 보인다
    cast: () => read(SRC.cast, "cast").then(a => Array.isArray(a) ? a : []).catch(() => []),
  };
})();
// /api/webtoon?id=번호&v=판 → 드라이브 그림 주소
const pic = (u, w) => {
  const id = /[?&]id=([\w-]+)/.exec(u || ""), v = /[?&]v=(\d+)/.exec(u || "");
  return id ? `https://lh3.googleusercontent.com/d/${id[1]}=w${w}${v ? `?v=${v[1]}` : ""}` : u;
};
// 그림이 안 뜨면 다른 주소로 한 번, 그래도 안 되면 잠시 뒤 원래 주소로 한 번 더
addEventListener("error", ev => {
  const i = ev.target, m = i && i.tagName === "IMG" && /googleusercontent\.com\/d\/([\w-]+)=w(\d+)|thumbnail\?id=([\w-]+)&sz=w(\d+)/.exec(i.src);
  if (!m) return;
  const n = +(i.dataset.try || 0); i.dataset.try = n + 1;
  if (n === 0) i.src = `https://drive.google.com/thumbnail?id=${m[1]}&sz=w${m[2]}`;
  else if (n === 1) setTimeout(() => { i.src = `https://lh3.googleusercontent.com/d/${m[3]}=w${m[4]}?r=${Date.now()}`; }, 2500);
}, true);

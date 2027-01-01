{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const blob = f => /^img\/[\w-]+\.(jpg|mp4)$/.test(f || "") ? f : "";
const spotOf = Object.fromEntries(SPOTS.map(s => [s.id, s]));
let photos = [], notes = {}, current = 0, reelIds = [], timer = 0;
const drawn = {};

// ---------- 틀 ----------
$("tabs").innerHTML = DAYS.map(D => `<a href="#day-${D.d}">${D.d}일차</a>`).join("");
$("days").innerHTML = DAYS.map(D => `<section class="day" id="day-${D.d}"><header class="hero"><div><p>${D.label}</p><h2>${D.title}</h2><small></small></div></header><div class="daymap"></div>
${SPOTS.filter(s => s.d === D.d).map(s => `<article class="spot empty" id="${s.id}"><div class="head"><b class="no"></b><div><h3>${s.n}</h3><p class="where"></p></div></div>
<p class="note"></p><div class="pics"></div></article>`).join("")}</section>`).join("");

const order = Object.fromEntries(SPOTS.map((s, i) => [s.id, i]));
function draw() {
  photos.sort((a, b) => order[a.spot] - order[b.spot] || (a.at || "").localeCompare(b.at || "") || a.id.localeCompare(b.id));
  place();
  for (const s of SPOTS) {
    const L = photos.filter(p => p.spot === s.id), el = $(s.id), sig = JSON.stringify([notes[s.id], L, no[s.id]]);
    if (drawn[s.id] === sig) continue;
    drawn[s.id] = sig;
    el.classList.toggle("empty", !L.length);
    el.querySelector(".no").textContent = no[s.id] || "";
    const first = L.find(p => p.at), g = gmap(s);
    el.querySelector(".where").innerHTML = `${first ? first.at.slice(11, 16) : s.t}${g ? ` <a href="${g}" target="_blank" rel="noopener">지도에서 보기</a>` : ""}`;
    el.querySelector(".note").textContent = notes[s.id] || "";
    el.querySelector(".pics").innerHTML = L.map(p => `<button type="button" style="--r:${((p.w || 1) / (p.h || 1)).toFixed(3)}" data-open="${esc(p.id)}" aria-label="${esc(p.cap || s.n)} 크게 보기">${blob(p.thumb) ? `<img loading="lazy" alt="${esc(p.cap || s.n)}" src="${blob(p.thumb)}">` : ""}${p.kind === "video" ? "<i>▶</i>" : ""}${p.cap ? `<span>${esc(p.cap)}</span>` : ""}</button>`).join("");
  }
  const n = photos.length, places = new Set(photos.map(p => p.spot)).size;
  $("count").textContent = n ? `${places}곳에서 남긴 사진 ${n}장` : "2026년 12월 28일부터 2027년 1월 1일까지";
  $("play").hidden = !n;
  const still = photos.filter(p => p.kind !== "video" && blob(p.asset)), wide = L => L.find(p => p.star) || L.find(p => p.w > p.h) || L[0];
  const top = still.find(p => p.cover) || wide(still);
  $("cover").style.backgroundImage = `url(${top ? blob(top.asset) : "cover.jpg"})`;
  $("credit").textContent = top ? "" : COVER_CREDIT;
  for (const D of DAYS) {
    const L = photos.filter(p => spotOf[p.spot].d === D.d), f = wide(still.filter(p => spotOf[p.spot].d === D.d)), h = $("day-" + D.d).querySelector(".hero");
    h.style.backgroundImage = f ? `url(${blob(f.asset)})` : ""; h.querySelector("small").textContent = `사진 ${L.length}장`;
  }
}
// ---------- 지도 ----------
const no = {}, spotLL = {};
const inIsland = ll => Array.isArray(ll) && ll[0] > 9.9 && ll[0] < 10.46 && ll[1] > 103.8 && ll[1] < 104.1;
const mid = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const gmap = s => spotLL[s.id] ? `https://www.google.com/maps/search/?api=1&query=${spotLL[s.id].map(v => v.toFixed(5))}` : "";
// 장소 번호와 위치: 사진에 위치가 있으면 그 가운데, 없으면 일정 장소의 위치
function place() {
  for (const D of DAYS) {
    let n = 0;
    for (const s of SPOTS.filter(s => s.d === D.d)) {
      const L = photos.filter(p => p.spot === s.id), G = L.map(p => p.ll).filter(inIsland);
      no[s.id] = L.length ? ++n : 0;
      spotLL[s.id] = G.length ? [mid(G.map(g => g[0])), mid(G.map(g => g[1]))] : s.ll;
    }
    const day = $("day-" + D.d); day.hidden = !n && !document.body.classList.contains("all");
    document.querySelector(`nav a[href="#day-${D.d}"]`).hidden = day.hidden;
    const el = day.querySelector(".daymap"), h = dayMap(D); if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
  }
  const h = bigMap(); if ($("bigmap").dataset.h !== h) { $("bigmap").dataset.h = h; $("bigmap").innerHTML = h; }
  $("mapsec").hidden = !h;
}
const land = (w, c = "") => `<path class="land" d="${ISLAND}"/><path class="road" d="${ROADS}" stroke-width="${w}"/>${c}`;
const near = ll => { const a = xy(ll); return AREAS.map(A => [Math.hypot(...xy(A.ll).map((v, i) => v - a[i])), A]).sort((p, q) => p[0] - q[0])[0][1]; };
function bigMap() {
  const got = {};
  for (const p of photos) {
    const ll = inIsland(p.ll) ? p.ll : spotLL[p.spot]; if (!inIsland(ll)) continue;
    const k = near(ll).k; (got[k] = got[k] || []).push(p);
  }
  const A = AREAS.filter(a => got[a.k]); if (!A.length) return "";
  const X = 1000, Y = 1690, top = 60;
  return `<svg viewBox="0 ${top} ${X} ${Y}" role="img" aria-label="푸꾸옥 섬 지도">${land(5)}${A.map(a => { const [x, y] = xy(a.ll); return `<path class="lead" d="M${x} ${y}L${a.at}"/><circle class="dot" cx="${x}" cy="${y}" r="13"/>`; }).join("")}</svg>${A.map(a => {
    const L = got[a.k], f = L.find(p => blob(p.thumb)) || L[0];
    return `<a class="pin" href="#${esc(f.spot)}" style="left:${a.at[0] / X * 100}%;top:${(a.at[1] - top) / Y * 100}%"><img alt="" src="${blob(f.thumb)}"><b>${a.n}</b><small>${L.length}장</small></a>`;
  }).join("")}`;
}
function dayMap(D) {
  const S = SPOTS.filter(s => s.d === D.d && no[s.id] && inIsland(spotLL[s.id])); if (!S.length) return "";
  const P = S.map(s => xy(spotLL[s.id])), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let w = Math.max(x1 - x0, 90) * 1.5, h = Math.max(y1 - y0, 70) * 1.35;
  const r = Math.min(1.7, Math.max(.95, w / h)); if (w / h > r) h = w / r; else w = h * r;
  const u = w / 100, X = (x0 + x1) / 2 - w / 2, Y = (y0 + y1) / 2 - h / 2;
  const groups = [];
  S.forEach((s, i) => { const g = groups.find(g => near(spotLL[g.s[0].id]) === near(spotLL[s.id]) && Math.hypot(g.p[0] - P[i][0], g.p[1] - P[i][1]) < 9 * u); g ? g.s.push(s) : groups.push({ p: P[i], s: [s] }); });
  const dots = photos.filter(p => spotOf[p.spot].d === D.d && inIsland(p.ll)).map(p => xy(p.ll));
  const km = [20, 10, 5, 2, 1, .5].find(v => v * KM < w * .35) || .5;
  return `<svg viewBox="${[X, Y, w, h].map(v => v.toFixed(1)).join(" ")}" role="img" aria-label="${D.d}일차에 사진 찍은 곳">${land(u * .5)}
<path class="way" d="M${P.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L")}" stroke-width="${u * .6}" stroke-dasharray="${u} ${u * 1.4}"/>
${dots.map(d => `<circle class="shot" cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${(u * .8).toFixed(2)}"/>`).join("")}
${groups.map(g => { const t = g.s.map(s => no[s.id]).join("·"), W = u * (5 + t.length * 2.4), [x, y] = g.p; const end = x > X + w * .62;
    return `<a href="#${g.s[0].id}"><rect class="num" x="${x - W / 2}" y="${y - u * 3.6}" width="${W}" height="${u * 7.2}" rx="${u * 3.6}"/><text class="numt" x="${x}" y="${y + u * 1.5}" font-size="${u * 4.2}" text-anchor="middle">${t}</text><text class="name" x="${end ? x - W / 2 - u * 1.5 : x + W / 2 + u * 1.5}" y="${y + u * 1.4}" font-size="${u * 3.9}" stroke-width="${u}" text-anchor="${end ? "end" : "start"}">${near(spotLL[g.s[0].id]).n}</text></a>`; }).join("")}
<path class="bar1" d="M${X + 4 * u} ${Y + h - 4 * u}h${km * KM}" stroke-width="${u * .6}"/><text class="name" x="${X + 4 * u}" y="${Y + h - 6 * u}" font-size="${u * 3.2}" stroke-width="${u}">${km}km</text></svg>`;
}
const COVER_CREDIT = "사진 Vivu Vietnam, CC BY-SA 4.0";
draw();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-20% 0px -75%" });
document.querySelectorAll(".day").forEach(d => io.observe(d));

// ---------- 불러오기 ----------
const say = t => { $("msg").hidden = !t; $("msg").textContent = t || ""; };
async function boot() {
  try {
    const r = await fetch("photos.json", { cache: "no-cache" }); if (!r.ok) throw 0;
    const j = await r.json();
    photos = j.photos.filter(p => spotOf[p.spot]); notes = j.notes || {}; draw();
    say(photos.length ? "" : "사진을 정리하고 있어요. 곧 여기에 나타나요.");
    if ($(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
  } catch (e) { say("앨범을 불러오지 못했어요. 페이지를 다시 열어 주세요."); }
}

// ---------- 크게 보기 ----------
function openShow(id) {
  reelIds = photos.map(p => p.id);
  $("reel").innerHTML = photos.map(p => {
    const s = spotOf[p.spot], src = blob(p.asset);
    return `<figure>${p.kind === "video" ? `<video controls playsinline preload="none" src="${src}" poster="${blob(p.thumb)}"></video>` : `<img loading="lazy" alt="${esc(p.cap || s.n)}" src="${src}">`}<figcaption>${esc(p.cap)}<small>${s.d}일차 ${s.n}</small></figcaption></figure>`;
  }).join("");
  if (!$("show").open) $("show").showModal();
  go(Math.max(0, reelIds.indexOf(id)), "instant");
}
function go(i, how) {
  const n = reelIds.length; if (!n) return $("show").close();
  current = Math.min(n - 1, Math.max(0, i));
  const r = $("reel"); r.scrollTo({ left: current * r.clientWidth, behavior: how || (matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth") });
  pos();
}
const pos = () => {
  $("pos").textContent = `${current + 1} / ${reelIds.length}`;
  const p = photos.find(x => x.id === reelIds[current]), ll = p && (inIsland(p.ll) ? p.ll : spotLL[p.spot]);
  $("mini").hidden = !inIsland(ll); if (!inIsland(ll)) return;
  const [x, y] = xy(ll);
  $("mini").innerHTML = `<svg viewBox="0 60 1000 1690" role="img" aria-label="${near(ll).n} 부근">${land(7)}<circle class="here" cx="${x}" cy="${y}" r="62"/></svg>`;
};
$("reel").addEventListener("scrollend", () => { const r = $("reel"); current = Math.round(r.scrollLeft / r.clientWidth); pos(); r.querySelectorAll("video").forEach((v, i) => v.pause()); });
$("prev").onclick = () => { auto(false); go(current - 1); }; $("next").onclick = () => { auto(false); go(current + 1); };
// 자동 넘기기: 4초마다 다음 사진. 직접 넘기거나 닫으면 멈춘다.
function auto(on) { clearInterval(timer); timer = on ? setInterval(() => current + 1 < reelIds.length ? go(current + 1) : auto(false), 4000) : 0; $("auto").textContent = on ? "멈추기" : "자동 넘기기"; $("auto").setAttribute("aria-pressed", !!on); }
$("auto").onclick = () => auto(!timer);
$("reel").addEventListener("pointerdown", () => auto(false));
$("close").onclick = () => $("show").close();
$("show").addEventListener("close", () => { auto(false); $("reel").innerHTML = ""; });
$("show").addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); auto(false); go(current + (e.key === "ArrowLeft" ? -1 : 1)); } });
$("play").onclick = () => { openShow(photos[0].id); auto(true); music(true); };

// ---------- 배경음악 ----------
// 휴대폰은 누르기 전에 소리를 못 내므로 버튼으로 켠다. 영상을 보거나 화면을 벗어나면 잠시 멈춘다.
const bgm = $("bgm"), LOUD = .6; let want = false, fade = 0;
function sound(on) {
  clearInterval(fade);
  if (on) { bgm.volume = 0; bgm.play().catch(() => { want = false; label(); }); }
  fade = setInterval(() => {
    const v = bgm.volume + (on ? .03 : -.06);
    bgm.volume = Math.min(LOUD, Math.max(0, v));
    if (on ? v >= LOUD : v <= 0) { clearInterval(fade); if (!on) bgm.pause(); }
  }, 50);
}
const label = () => document.querySelectorAll("[data-music]").forEach(b => { b.textContent = want ? "음악 끄기" : "음악 켜기"; b.setAttribute("aria-pressed", want); });
function music(on) { if (on === want) return; want = on; label(); sound(on); }
document.querySelectorAll("[data-music]").forEach(b => { b.onclick = () => music(!want); });
document.addEventListener("visibilitychange", () => { if (!want) return; if (document.hidden) { clearInterval(fade); bgm.pause(); } else sound(true); });
$("reel").addEventListener("play", () => { auto(false); if (want) sound(false); }, true);
for (const k of ["pause", "ended"]) $("reel").addEventListener(k, () => { if (want && !document.hidden) sound(true); }, true);
$("show").addEventListener("close", () => { if (want && bgm.paused) sound(true); });
$("days").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.open) openShow(b.dataset.open);
});

boot();
}

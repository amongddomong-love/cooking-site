/* 가족 비밀번호로 여는 문 — 화면·일정·사진은 vault/ 안에 잠겨 있다(AES-GCM, PBKDF2-SHA256).
   비밀번호를 모르면 이 파일과 잠긴 덩어리만 보인다. */
(function () {
  const view = document.getElementById("view");
  const KEYSTORE = "pq.vault.key";
  const te = new TextEncoder(), td = new TextDecoder();
  const b64 = { to: u => btoa(String.fromCharCode(...new Uint8Array(u))), from: s => Uint8Array.from(atob(s), c => c.charCodeAt(0)) };
  let key = null;
  const cache = {};

  async function open(buf) {
    const u = new Uint8Array(buf);
    return crypto.subtle.decrypt({ name: "AES-GCM", iv: u.subarray(0, 12) }, key, u.subarray(12));
  }
  async function fetchBin(p) {
    const r = await fetch(p, { cache: "force-cache" });
    if (!r.ok) throw new Error(p + " " + r.status);
    return r.arrayBuffer();
  }
  // 잠긴 사진·음악 → 이 브라우저 안에서만 쓰는 주소(blob:)
  let openMode = false; // v.json 에 open:true → 잠금 없음(2026-12-17)
  function url(p, type) {
    if (openMode) return Promise.resolve(p);
    if (!cache[p]) cache[p] = fetchBin(p).then(open).then(b => URL.createObjectURL(new Blob([b], { type: type || "image/jpeg" })));
    return cache[p];
  }
  let vinfo = null; // v.json: 소금·반복 횟수·(숫자 비밀번호면) 자릿수 pin
  const getV = () => vinfo || (vinfo = fetch("vault/v.json", { cache: "no-store" }).then(r => r.json()));
  async function deriveKey(pw) {
    const v = await getV();
    const base = await crypto.subtle.importKey("raw", te.encode(pw.normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: b64.from(v.salt), iterations: v.iter }, base, 256);
    return bits;
  }
  async function useRaw(raw) { key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]); }

  async function start() {
    const js = td.decode(await open(await fetchBin("vault/app.bin?" + Date.now())));
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = URL.createObjectURL(new Blob([js], { type: "text/javascript" }));
      s.onload = res; s.onerror = rej; document.body.appendChild(s);
    });
  }
  function devLoad() { // 내 PC 미리보기(localhost?dev)에서만: 잠그지 않은 원본으로 열기(블로그·가족 사진 없음)
    const list = ["geo.js", "data.js", "guide_geo.js", "guide.js"]; // 2026-12-16 설명판 (예전 그림판 = family·scenes·trip.js)
    (function next() { const f = list.shift(); if (!f) return; const s = document.createElement("script"); s.src = f + "?" + Date.now(); s.onload = next; document.body.appendChild(s); })();
  }

  async function lockScreen(msg) {
    let pin = 0; try { pin = (await getV()).pin || 0; } catch (e) { /* v.json 못 읽으면 일반 입력칸 */ }
    const field = pin
      ? `<input id="pw" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="${pin}" autocomplete="off" placeholder="${"○".repeat(pin)}" aria-label="가족 비밀번호 숫자 ${pin}자리" required>`
      : `<input id="pw" type="password" inputmode="text" autocapitalize="off" spellcheck="false" placeholder="가족 비밀번호" aria-label="가족 비밀번호" required>`;
    view.innerHTML = `<div class="wrap lock"><div class="card lockcard">
  <div class="lock-ico">🌴🔒</div>
  <h2>승민선우 후꾸옥 여행</h2>
  <p class="muted">${pin ? `가족 비밀번호 <b>숫자 ${pin}자리</b>를 누르면 열려요.` : "가족 비밀번호를 넣으면 열려요."}</p>
  <form id="lockf" autocomplete="off">
    ${field}
    <label class="small"><input type="checkbox" id="remember" checked> 이 기기에서 기억하기</label>
    <button class="btn main" type="submit">열기</button>
  </form>
  <p class="small" id="lockmsg" role="status" style="color:var(--coral);min-height:1.4em">${msg || ""}</p>
</div></div>`;
    const f = document.getElementById("lockf"), inp = document.getElementById("pw");
    let busy = false;
    async function tryOpen() {
      if (busy) return;
      const pw = inp.value.trim(), rem = document.getElementById("remember").checked;
      const m = document.getElementById("lockmsg");
      if (pin && pw.length !== pin) { m.textContent = `숫자 ${pin}자리를 눌러 주세요.`; return; }
      busy = true; m.textContent = "여는 중…";
      try {
        const raw = await deriveKey(pw); await useRaw(raw);
        await start();
        if (rem) try { localStorage.setItem(KEYSTORE, b64.to(raw)); } catch (er) { /* 저장 못 해도 이번엔 열림 */ }
      } catch (er) {
        key = null; busy = false;
        m.textContent = "비밀번호가 맞지 않아요. 다시 눌러 주세요.";
        if (pin) { inp.value = ""; inp.focus(); }
      }
    }
    f.addEventListener("submit", e => { e.preventDefault(); tryOpen(); });
    if (pin) inp.addEventListener("input", () => { // 숫자만 남기고, 다 누르면 바로 열기
      const v = inp.value.replace(/\D/g, "").slice(0, pin);
      if (v !== inp.value) inp.value = v;
      if (v.length === pin) tryOpen();
    });
    setTimeout(() => { if (inp) inp.focus(); }, 50);
  }

  window.PQV = {
    url,
    lock() { try { localStorage.removeItem(KEYSTORE); } catch (e) { /* 무시 */ } location.hash = "#home"; location.reload(); },
  };

  (async function boot() {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]dev\b/.test(location.search)) { devLoad(); return; }
    try { if ((await getV()).open) { // 잠금 해제판: 비밀번호 없이 바로 연다
      openMode = true; window.PQV.open = true;
      try { localStorage.removeItem(KEYSTORE); } catch (e) { /* 무시 */ }
      const s = document.createElement("script"); s.src = "vault/open/app.js?" + Date.now(); document.body.appendChild(s); return;
    } } catch (e) { /* v.json 못 읽으면 아래 잠금 화면 */ }
    if (!window.crypto || !crypto.subtle) { lockScreen("이 브라우저에서는 열 수 없어요(https 주소로 열어 주세요)."); return; }
    let saved = null; try { saved = localStorage.getItem(KEYSTORE); } catch (e) { /* 무시 */ }
    if (saved) {
      try { await useRaw(b64.from(saved)); await start(); return; }
      catch (e) { try { localStorage.removeItem(KEYSTORE); } catch (er) { /* 무시 */ } key = null; }
    }
    lockScreen();
  })();
})();

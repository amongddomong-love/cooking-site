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
  // 잠긴 사진 → 이 브라우저 안에서만 쓰는 주소(blob:)
  function url(p) {
    if (!cache[p]) cache[p] = fetchBin(p).then(open).then(b => URL.createObjectURL(new Blob([b], { type: "image/jpeg" })));
    return cache[p];
  }
  async function deriveKey(pw) {
    const v = await (await fetch("vault/v.json", { cache: "no-store" })).json();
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
    const list = ["geo.js", "data.js", "family.js", "scenes.js", "trip.js"];
    (function next() { const f = list.shift(); if (!f) return; const s = document.createElement("script"); s.src = f + "?" + Date.now(); s.onload = next; document.body.appendChild(s); })();
  }

  function lockScreen(msg) {
    view.innerHTML = `<div class="wrap lock"><div class="card lockcard">
  <div class="lock-ico">🌴🔒</div>
  <h2>우리 가족만 보는 여행 페이지예요</h2>
  <p class="muted">가족 비밀번호를 넣으면 열려요.</p>
  <form id="lockf" autocomplete="off">
    <input id="pw" type="password" inputmode="text" autocapitalize="off" spellcheck="false" placeholder="가족 비밀번호" aria-label="가족 비밀번호" required>
    <label class="small"><input type="checkbox" id="remember" checked> 이 기기에서 기억하기</label>
    <button class="btn main" type="submit">열기</button>
  </form>
  <p class="small" id="lockmsg" role="status" style="color:var(--coral);min-height:1.4em">${msg || ""}</p>
</div></div>`;
    const f = document.getElementById("lockf");
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const pw = document.getElementById("pw").value.trim(), rem = document.getElementById("remember").checked;
      const m = document.getElementById("lockmsg"); m.textContent = "여는 중…";
      try {
        const raw = await deriveKey(pw); await useRaw(raw);
        await start();
        if (rem) try { localStorage.setItem(KEYSTORE, b64.to(raw)); } catch (er) { /* 저장 못 해도 이번엔 열림 */ }
      } catch (er) { key = null; m.textContent = "비밀번호가 맞지 않아요. 다시 넣어 주세요."; }
    });
    setTimeout(() => { const i = document.getElementById("pw"); if (i) i.focus(); }, 50);
  }

  window.PQV = {
    url,
    lock() { try { localStorage.removeItem(KEYSTORE); } catch (e) { /* 무시 */ } location.hash = "#home"; location.reload(); },
  };

  (async function boot() {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]dev\b/.test(location.search)) { devLoad(); return; }
    if (!window.crypto || !crypto.subtle) { lockScreen("이 브라우저에서는 열 수 없어요(https 주소로 열어 주세요)."); return; }
    let saved = null; try { saved = localStorage.getItem(KEYSTORE); } catch (e) { /* 무시 */ }
    if (saved) {
      try { await useRaw(b64.from(saved)); await start(); return; }
      catch (e) { try { localStorage.removeItem(KEYSTORE); } catch (er) { /* 무시 */ } key = null; }
    }
    lockScreen();
  })();
})();

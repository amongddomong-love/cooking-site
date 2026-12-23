// 게임 탭 줄 + 영상 재생 (게임·디아블로2 화면이 함께 씀, 2026-12-23)
// 새 게임 = GAME_TABS 한 줄 + data.js 항목 하나. 영상 = videos.js 한 줄 + [영상ID, 시작초, 이름]
const GAME_TABS = [["all", "전체"], ["diablo2", "디아블로2"], ["starcraft", "스타크래프트"], ["lol", "리그 오브 레전드"], ["pubg", "배틀그라운드"], ["minecraft", "마인크래프트"], ["zelda", "젤다"], ["mariokart", "마리오 카트"], ["animal", "동물의 숲"], ["stardew", "스타듀 밸리"], ["eldenring", "엘든 링"], ["civ6", "문명 6"]];

const GameUI = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mmss = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

  function tabs(current) {
    const row = document.querySelector("#gameTabs");
    row.innerHTML = GAME_TABS.map(([k, n]) => `<a href="${k === "diablo2" ? "../diablo2/" : `../game/#${k}`}"${k === current ? ' aria-current="page"' : ""}>${n}</a>`).join("");
    const cur = row.querySelector("[aria-current]");
    if (cur) row.scrollLeft = cur.offsetLeft - row.offsetLeft - (row.clientWidth - cur.offsetWidth) / 2;
  }

  // list: [[영상ID, 시작초, 이름], ...]
  const clips = list => !list || !list.length ? "" : `<div class="g-clips">${list.map(([id, at, name]) => {
    const v = VIDEOS[id];
    return `<button type="button" class="g-clip" data-video="${id}" data-at="${at}" aria-expanded="false"><i aria-hidden="true"></i><span><b>${name}</b><small>${esc(v[1])} · ${at ? `${mmss(at)}부터` : v[2]}</small></span></button>`;
  }).join("")}</div>`;

  const close = () => {
    document.querySelectorAll(".g-player").forEach(x => x.remove());
    document.querySelectorAll('.g-clip[aria-expanded="true"]').forEach(x => x.setAttribute("aria-expanded", "false"));
  };

  document.addEventListener("click", e => {
    if (e.target.closest(".g-close")) {
      const b = document.querySelector('.g-clip[aria-expanded="true"]');
      close(); if (b) b.focus(); return;
    }
    const b = e.target.closest(".g-clip"); if (!b) return;
    const open = b.getAttribute("aria-expanded") === "true";
    close(); if (open) return;
    const { video: id, at } = b.dataset, v = VIDEOS[id];
    b.setAttribute("aria-expanded", "true");
    b.parentElement.insertAdjacentHTML("afterend", `<div class="g-player"><div class="g-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?start=${at}&autoplay=1&rel=0&playsinline=1" title="${esc(v[0])}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <p><span>${esc(v[0])}</span><a href="https://www.youtube.com/watch?v=${id}${+at ? `&t=${at}s` : ""}" target="_blank" rel="noopener noreferrer">유튜브에서 보기</a><button type="button" class="d2-btn small g-close">닫기</button></p></div>`);
  });

  return { tabs, clips };
})();

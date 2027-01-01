// 앨범 장소 목록. 실제로 다닌 일정(2027-01-01 정리)을 사진 찍는 장소 단위로 묶은 것.
// id 는 사진이 가리키는 값이라 바꾸면 안 된다. from = 그 장소가 시작되는 현지 시각(폰 시계 기준), ll = 위도·경도
const DAYS = [
  { d: 1, date: "2026-12-28", label: "12월 28일 월요일", title: "인천에서 푸꾸옥으로" },
  { d: 2, date: "2026-12-29", label: "12월 29일 화요일", title: "사파리와 그랜드월드 야경" },
  { d: 3, date: "2026-12-30", label: "12월 30일 수요일", title: "리조트에서 쉬고 까미아 저녁" },
  { d: 4, date: "2026-12-31", label: "12월 31일 목요일", title: "썬셋타운에서 보낸 마지막 날" },
  { d: 5, date: "2027-01-01", label: "1월 1일 금요일", title: "새해 첫날 집으로" }
];
const MELIA = [10.35804, 103.84952], PQC = [10.16282, 103.99801], SUNSET = [10.0269, 104.00792], GW = [10.32832, 103.86276], ICN = [37.46, 126.44];
const SPOTS = [
  { id: "d1-icn", d: 1, from: "2026-12-28T00:00", t: "14:05", n: "인천공항 출발", ll: ICN },
  { id: "d1-fly", d: 1, from: "2026-12-28T16:50", t: "17:05", n: "비행기 안" },
  { id: "d1-pqc", d: 1, from: "2026-12-28T20:50", t: "21:00", n: "푸꾸옥 공항 도착", ll: PQC },
  { id: "d1-villa", d: 1, from: "2026-12-28T21:50", t: "22:30", n: "멜리아 빈펄 첫날 밤", ll: MELIA },
  { id: "d2-morning", d: 2, from: "2026-12-29T04:00", t: "06:30", n: "리조트 아침", ll: MELIA },
  { id: "d2-zoo", d: 2, from: "2026-12-29T07:50", t: "08:30", n: "꼬마 사육사 체험", ll: [10.33704, 103.89145] },
  { id: "d2-safari", d: 2, from: "2026-12-29T10:00", t: "10:00", n: "빈펄 사파리", ll: [10.33704, 103.89145] },
  { id: "d2-giraffe", d: 2, from: "2026-12-29T11:45", t: "12:00", n: "기린 레스토랑", ll: [10.33287, 103.89109] },
  { id: "d2-rest", d: 2, from: "2026-12-29T12:45", t: "13:08", n: "낮잠과 풀빌라", ll: MELIA },
  { id: "d2-dinner", d: 2, from: "2026-12-29T16:45", t: "17:40", n: "그랜드월드 저녁 식사", ll: [10.32671, 103.85966] },
  { id: "d2-teddy", d: 2, from: "2026-12-29T18:40", t: "18:40", n: "테디베어 뮤지엄", ll: GW },
  { id: "d2-boat", d: 2, from: "2026-12-29T19:25", t: "19:30", n: "베니스 수상택시", ll: GW },
  { id: "d2-canal", d: 2, from: "2026-12-29T20:00", t: "20:00", n: "운하 거리 야경", ll: GW },
  { id: "d2-night", d: 2, from: "2026-12-29T21:00", t: "21:00", n: "숙소의 밤", ll: MELIA },
  { id: "d3-beach", d: 3, from: "2026-12-30T04:00", t: "08:00", n: "리조트 해변과 수영장", ll: MELIA },
  { id: "d3-lunch", d: 3, from: "2026-12-30T12:00", t: "12:00", n: "자라나 점심", ll: MELIA },
  { id: "d3-pool", d: 3, from: "2026-12-30T13:20", t: "13:30", n: "풀빌라 오후", ll: MELIA },
  { id: "d3-spa", d: 3, from: "2026-12-30T16:20", t: "17:00", n: "크라운 스파", ll: GW },
  { id: "d3-camia", d: 3, from: "2026-12-30T19:15", t: "19:30", n: "까미아 바닷가 저녁", ll: [10.26402, 103.92985] },
  { id: "d3-night", d: 3, from: "2026-12-30T21:05", t: "21:10", n: "숙소 마지막 밤", ll: MELIA },
  { id: "d4-swim", d: 4, from: "2026-12-31T04:00", t: "09:00", n: "마지막 수영과 체크아웃", ll: MELIA },
  { id: "d4-sikgaek", d: 4, from: "2026-12-31T12:20", t: "13:00", n: "식객 점심", ll: [10.13075, 103.98279] },
  { id: "d4-town", d: 4, from: "2026-12-31T13:55", t: "14:10", n: "썬셋타운", ll: SUNSET },
  { id: "d4-buggy", d: 4, from: "2026-12-31T14:55", t: "15:00", n: "버기 투어", ll: SUNSET },
  { id: "d4-kiss", d: 4, from: "2026-12-31T15:45", t: "15:45", n: "키스 브릿지와 바닷가", ll: SUNSET },
  { id: "d4-blue", d: 4, from: "2026-12-31T16:50", t: "17:00", n: "블루테이블 저녁과 해넘이", ll: [10.03178, 104.00637] },
  { id: "d4-eve", d: 4, from: "2026-12-31T18:00", t: "18:00", n: "썬셋타운 밤거리", ll: SUNSET },
  { id: "d4-pqc", d: 4, from: "2026-12-31T18:50", t: "19:15", n: "푸꾸옥 공항", ll: PQC },
  { id: "d5-fly", d: 5, from: "2026-12-31T21:50", t: "22:10", n: "비행기에서 맞은 새해" },
  { id: "d5-icn", d: 5, from: "2027-01-01T05:10", t: "05:20", n: "인천 도착", ll: ICN },
  { id: "d5-home", d: 5, from: "2027-01-01T07:00", t: "07:47", n: "새해 첫 해와 집" }
];
const mins = s => Date.parse(s.slice(0, 16) + "Z") / 6e4;
const km = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 109);
// 사진 찍은 시각(폰 시계, "2026-12-29T10:20")과 위치(있으면)로 장소 고르기.
// 시각이 가장 가까운 곳이 기본이고, 위치가 있으면 일정이 밀리거나 당겨져도 실제 장소를 따른다.
function guessSpot(at, ll) {
  if (!at) return null;
  const m = mins(at);
  let best = null, score = Infinity;
  SPOTS.forEach((s, i) => {
    const a = mins(s.from), b = i + 1 < SPOTS.length ? mins(SPOTS[i + 1].from) : a + 1440;
    let v = m < a ? a - m : m >= b ? m - b + 1 : 0;
    if (ll && s.ll) v += Math.min(Math.max(0, km(ll, s.ll) - (s.ll === ICN ? 5 : .1)), 20) * 150;
    else if (ll) v += 200;
    if (v < score) { score = v; best = s; }
  });
  return best.id;
}
// 폰 시계 → 앨범 시각. 비행 중부터 귀국 전까지 폰이 아직 한국 시각이면 2시간 뺀다.
function tripTime(naive, offsetMin) {
  if (offsetMin !== 540) return naive;
  const m = mins(naive);
  if (m < mins("2026-12-28T22:50") || m >= mins("2027-01-01T00:10")) return naive;
  return new Date((m - 120) * 6e4).toISOString().slice(0, 16);
}
if (typeof module !== "undefined") module.exports = { SPOTS, DAYS, guessSpot, tripTime };
// 큰 지도에 묶어 보여 줄 지역. at = 사진 핀을 놓을 그림 좌표(겹치지 않게 바다 쪽으로 뺀 자리)
const AREAS = [
  { k: "melia", n: "멜리아 빈펄", ll: MELIA, at: [150, 180] },
  { k: "safari", n: "빈펄 사파리", ll: [10.33704, 103.89145], at: [430, 375] },
  { k: "gw", n: "그랜드월드", ll: GW, at: [120, 610] },
  { k: "camia", n: "옹랑 해변", ll: [10.26402, 103.92985], at: [265, 820] },
  { k: "pqc", n: "푸꾸옥 공항", ll: PQC, at: [800, 930] },
  { k: "sona", n: "소나시", ll: [10.13075, 103.98279], at: [400, 1170] },
  { k: "sunset", n: "썬셋타운", ll: SUNSET, at: [470, 1480] }
];

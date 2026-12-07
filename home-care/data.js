// 우리집 살림판 기본 템플릿 (2026-12-07)
const HOUSE_DEFAULTS = {
  trash: { mon: ["일반쓰레기"], tue: [], wed: ["재활용", "음식물"], thu: [], fri: ["일반쓰레기"], sat: [], sun: ["재활용", "음식물"] },
  cycles: [
    { id: "c1", name: "정수기 필터 교체", cycleDays: 120, lastDone: "" },
    { id: "c2", name: "주방 수세미·행주 교체", cycleDays: 14, lastDone: "" },
    { id: "c3", name: "가족 칫솔 교체", cycleDays: 60, lastDone: "" },
    { id: "c4", name: "세탁조 청소", cycleDays: 30, lastDone: "" },
    { id: "c5", name: "공기청정기 필터 점검", cycleDays: 90, lastDone: "" },
  ],
  bills: { items: [{ id: "b1", name: "아파트 관리비", day: 25 }, { id: "b2", name: "도시가스 요금", day: 20 }, { id: "b3", name: "통신·인터넷 요금", day: 22 }, { id: "b4", name: "카드 대금 확인", day: 15 }], paid: {} },
  kids: [{ id: "k1", day: "상시", name: "물통·손수건 챙기기", done: false }, { id: "k2", day: "월", name: "실내화 챙기기", done: false }, { id: "k3", day: "수", name: "체육복·운동화 확인", done: false }, { id: "k4", day: "금", name: "실내화 가져와서 빨기", done: false }],
  season: {
    spring: [{ id: "s1", name: "겨울 패딩·코트 세탁 및 정리", done: false }, { id: "s2", name: "방충망·창틀 먼지 청소", done: false }, { id: "s3", name: "봄 이불 교체", done: false }],
    summer: [{ id: "u1", name: "에어컨 필터 세척 및 시운전", done: false }, { id: "u2", name: "선풍기·제습기 꺼내 닦기", done: false }, { id: "u3", name: "장마철 제습제 교체", done: false }],
    autumn: [{ id: "a1", name: "에어컨 송풍 건조 후 커버 씌우기", done: false }, { id: "a2", name: "환절기 이불·가을 옷 꺼내기", done: false }, { id: "a3", name: "가습기 세척 및 점검", done: false }],
    winter: [{ id: "w1", name: "보일러 난방 가동·배관 점검", done: false }, { id: "w2", name: "수도계량기 보온·동파 대비", done: false }, { id: "w3", name: "창문 틈새 바람막이 점검", done: false }],
  },
};

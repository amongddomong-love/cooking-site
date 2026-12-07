// Business English Coach — 실무 심화 · 출장/골프 확장 팩 (2026-12-07)
if (typeof EN_LESSONS !== "undefined" && Array.isArray(EN_LESSONS)) {
  EN_LESSONS.push(
    {
      id: "p4-lcr-briefing", phase: 4, category: "alm", level: "Intermediate", emoji: "💧",
      title: "유동성(LCR) 지표 브리핑",
      situation: "해외 지점·본점 화상회의에서 이번 달 LCR 변동 원인과 대응 방안을 짧게 보고한다.",
      sentences: [
        { en: "Our LCR edged down slightly this month due to seasonal corporate deposit outflows.", ko: "이번 달 LCR은 계절적 기업예금 유출로 인해 소폭 하락했습니다.", note: "'edge down slightly'는 급락이 아닌 완만한 소폭 하락을 보고할 때 자연스럽다.", expr: [["edge down slightly", "소폭 하락하다"], ["deposit outflows", "예금 유출"]] },
        { en: "However, we maintain a comfortable buffer well above the regulatory minimum.", ko: "하지만 규제 최저 기준을 크게 웃도는 충분한 버퍼를 유지하고 있습니다.", note: "리스크 보고에서는 우려 요인 뒤에 반드시 '안정적 버퍼'를 바로 덧붙인다.", expr: [["comfortable buffer", "충분한 완충 여력"], ["well above ~", "~을 크게 웃도는"]] },
        { en: "We are closely monitoring short-term wholesale funding and high-quality liquid assets.", ko: "단기 도매조달과 고유동성자산(HQLA)을 면밀히 모니터링하고 있습니다.", note: "HQLA를 처음 말할 때는 'high-quality liquid assets'로 풀어 말하는 편이 명확하다.", expr: [["closely monitor", "면밀히 모니터링하다"], ["wholesale funding", "도매자금 조달"]] }
      ],
      variation: { template: "Our ___ edged down slightly due to ___, but we maintain a comfortable buffer.", hint: "최근 변동이 있었던 지표와 원인을 넣어 한 문장으로 요약해 보세요." }
    },
    {
      id: "p4-rate-sensitivity", phase: 4, category: "alm", level: "Intermediate", emoji: "📈",
      title: "금리 민감도(NII · ΔEVE) 설명",
      situation: "기준금리 인하 시나리오가 은행 순이자이익(NII)과 경제적 가치(EVE)에 미치는 영향을 설명한다.",
      sentences: [
        { en: "Under a 25-basis-point rate cut scenario, our 12-month NII is expected to decline modestly.", ko: "25bp 금리 인하 시나리오에서 향후 12개월 순이자이익은 완만하게 감소할 것으로 예상됩니다.", note: "금리 변동 폭은 '25-basis-point(25bp)'로 표현하며, 'modestly'는 과장 없는 실무 톤을 만든다.", expr: [["basis point (bp)", "베이시스 포인트 (0.01%p)"], ["decline modestly", "완만하게 감소하다"]] },
        { en: "This is mainly because floating-rate loans reprice faster than core deposits.", ko: "주로 변동금리 대출이 핵심예금보다 금리 재산정 속도가 빠르기 때문입니다.", note: "'reprice'는 ALM에서 금리 재산정(만기 도래·변동금리 반영)을 뜻하는 핵심 동사다.", expr: [["floating-rate loans", "변동금리 대출"], ["reprice faster than ~", "~보다 금리가 빨리 재산정되다"]] },
        { en: "To mitigate this sensitivity, we plan to extend the duration of our bond portfolio.", ko: "이러한 민감도를 완화하기 위해 채권 포트폴리오의 듀레이션을 늘릴 계획입니다.", note: "'mitigate'는 리스크 관리 보고에서 가장 자주 쓰이는 '완화하다' 동사다.", expr: [["mitigate ~", "(리스크를) 완화하다"], ["extend the duration", "듀레이션을 늘리다"]] }
      ],
      variation: { template: "To mitigate ___, we plan to ___.", hint: "금리·유동성 리스크 대응 전략 한 가지를 넣어 말해 보세요." }
    },
    {
      id: "p4-ir-qa", phase: 4, category: "meeting", level: "Intermediate", emoji: "🎤",
      title: "해외 IR · 컨퍼런스콜 Q&A 대응",
      situation: "해외 애널리스트가 예상 밖의 세부 수치를 질문했을 때 침착하게 답변하거나 후속 확인을 약속한다.",
      sentences: [
        { en: "That's a great question. Let me break down the key drivers behind that figure.", ko: "좋은 질문입니다. 해당 수치의 주요 원인을 나누어 설명드리겠습니다.", note: "답변 전 생각할 2~3초를 벌면서 논리적으로 시작할 수 있는 만능 도입구다.", expr: [["break down ~", "~을 항목별로 나누어 설명하다"], ["key drivers", "핵심 요인"]] },
        { en: "I don't have the exact breakdown in front of me, so I'll follow up by email right after this call.", ko: "정확한 세부 내역이 지금 앞에 없어, 통화 직후 이메일로 회신드리겠습니다.", note: "모르는 수치를 어림짐작하지 않고 정확히 후속 공유하겠다고 약속하는 것이 신뢰를 높인다.", expr: [["in front of me", "지금 내 앞에(자료가)"], ["follow up by email", "이메일로 후속 회신하다"]] },
        { en: "Could I check if that addresses your question, or would you like more color on the funding mix?", ko: "질문에 충분한 답변이 되었을까요, 아니면 조달 구성에 대해 조금 더 설명드릴까요?", note: "금융권에서 'more color'는 '더 구체적인 배경·세부 설명'을 뜻하는 관용 표현이다.", expr: [["address your question", "질문에 답이 되다"], ["more color on ~", "~에 대한 추가 설명"]] }
      ],
      variation: { template: "I don't have the exact ___ in front of me, so I'll follow up by ___.", hint: "회의 중 즉시 답하기 어려운 항목을 정중히 넘기는 연습을 해 보세요." }
    },
    {
      id: "p2-trip-golf", phase: 2, category: "daily", level: "Beginner", emoji: "⛳",
      title: "해외 출장 · 골프 라운드 스몰토크",
      situation: "해외 파트너와 저녁 식사나 친선 라운드 중 부담 없이 대화를 이어 간다.",
      sentences: [
        { en: "Thank you for having me. The course is in fantastic condition today.", ko: "초대해 주셔서 감사합니다. 오늘 코스 상태가 정말 훌륭하네요.", note: "'Thank you for having me'는 식사·행사·라운드 초대에 두루 쓰는 자연스러운 인사다.", expr: [["Thank you for having me.", "초대해 주셔서 감사합니다"], ["in fantastic condition", "상태가 아주 좋은"]] },
        { en: "Great shot! That landed right in the middle of the fairway.", ko: "나이스 샷! 페어웨이 한가운데에 딱 떨어졌네요.", note: "라운드 중 동반자를 칭찬하는 가장 짧고 자연스러운 표현이다.", expr: [["in the middle of ~", "~의 한가운데에"], ["fairway", "페어웨이"]] },
        { en: "It was a real pleasure spending the afternoon with you. Let's stay in touch.", ko: "함께 오후 시간을 보내서 정말 즐거웠습니다. 계속 연락하고 지내요.", note: "헤어질 때 'Let's stay in touch'로 다음 만남의 여지를 자연스럽게 남긴다.", expr: [["spend the afternoon with ~", "~와 오후를 보내다"], ["stay in touch", "계속 연락하다"]] }
      ],
      variation: { template: "Thank you for having me. ___ is in fantastic condition today.", hint: "출장지 날씨, 호텔, 코스 등을 넣어 인사말을 바꿔 보세요." }
    }
  );
}

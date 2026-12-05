// 레시피 데이터. 초보자용 한식·양식·이색 가정식. cuisine(한식/양식/이색) 아래 category 로 나뉜다.
// amount 는 기본 인분(servings) 기준 수치, 숫자가 아닌 분량은 amount: null + note. skills 는 skills.js 의 기초 스킬 id. tags: kids(초등 메뉴)·night(야식).
// img 는 Kling 생성 사진(COOKING/tools/gen_food_images.py) — 없으면 카드에 emoji 가 대신 나온다.
const RECIPES = [
  {
    "id": "kimchi-jjigae",
    "title": "7분 김치찌개",
    "emoji": "🍲",
    "cuisine": "한식",
    "img": "img/kimchi-jjigae.jpg",
    "category": "국·찌개",
    "time": 30,
    "level": "쉬움",
    "servings": 4,
    "desc": "육수 없이 쌀뜨물에 돼지고기를 먼저 끓여 기름 맛을 우린 뒤 김치를 넣는 빠른 김치찌개입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6872490"
    },
    "ingredients": [
      {
        "name": "묵은지",
        "amount": 0.25,
        "unit": "포기",
        "note": "종이컵 3컵 분량"
      },
      {
        "name": "돼지고기",
        "amount": 150,
        "unit": "g",
        "note": "종이컵 1컵 분량"
      },
      {
        "name": "쌀뜨물",
        "amount": 4,
        "unit": "컵"
      },
      {
        "name": "된장",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "청양고추",
        "amount": 1,
        "unit": "개",
        "note": "취향껏"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "대파",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "국간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "새우젓",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "묵은지는 속을 털어내고 잘게 썰고, 돼지고기와 청양고추·대파도 손질해 둡니다."
      },
      {
        "text": "냄비에 쌀뜨물과 돼지고기를 넣고 된장 반 큰술을 풀어 잡내를 잡으며 끓이고, 떠오르는 거품은 걷어냅니다."
      },
      {
        "text": "고기 기름이 국물에 충분히 우러나면 썰어 둔 김치를 넣습니다."
      },
      {
        "text": "고춧가루·다진 마늘·국간장을 넣고 새우젓으로 간을 맞춥니다."
      },
      {
        "text": "싱거우면 김칫국물을 3~4큰술 더하고 청양고추를 넣어 한소끔 끓입니다."
      },
      {
        "text": "마지막에 대파를 올려 마무리합니다."
      }
    ],
    "tip": "김치와 고기 비율을 3:1로 맞추고, 쌀뜨물에 된장을 아주 조금 풀어 돼지고기 잡내를 잡는 것이 핵심입니다.",
    "skills": [
      "broth",
      "seasoning",
      "knife"
    ],
    "tags": []
  },
  {
    "id": "doenjang-jjigae",
    "title": "구수한 된장찌개",
    "emoji": "🥘",
    "cuisine": "한식",
    "img": "img/doenjang-jjigae.jpg",
    "category": "국·찌개",
    "time": 45,
    "level": "쉬움",
    "servings": 3,
    "desc": "쌀뜨물에 무를 먼저 끓여 단맛을 내고 된장을 넉넉히 풀어 오래 끓인 뒤 설탕을 살짝 넣는 구수한 된장찌개입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6941371"
    },
    "ingredients": [
      {
        "name": "쌀뜨물",
        "amount": 7,
        "unit": "컵"
      },
      {
        "name": "된장",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.3,
        "unit": "큰술"
      },
      {
        "name": "무",
        "amount": 1,
        "unit": "토막"
      },
      {
        "name": "감자",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "두부",
        "amount": 0.5,
        "unit": "모"
      },
      {
        "name": "버섯",
        "amount": 1,
        "unit": "줌"
      },
      {
        "name": "청양고추",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "홍고추",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 0.2,
        "unit": "대"
      }
    ],
    "steps": [
      {
        "text": "냄비에 쌀뜨물을 붓고 끓입니다."
      },
      {
        "text": "납작하게 썬 무를 넣고 끓여 국물에 단맛을 냅니다.",
        "timer": 10
      },
      {
        "text": "된장을 국물에 잘 풀어 줍니다."
      },
      {
        "text": "불을 줄여 된장 맛이 깊게 배도록 더 끓입니다.",
        "timer": 15
      },
      {
        "text": "다진 마늘·고춧가루·설탕을 넣습니다."
      },
      {
        "text": "깍둑 썬 감자·두부·버섯과 고추·대파를 넣고 감자와 두부에 맛이 밸 때까지 바글바글 끓입니다."
      }
    ],
    "tip": "된장을 푼 뒤 약불에서 15~20분 충분히 끓여 떫은맛을 날리고, 설탕을 아주 조금 넣어 된장의 짠맛을 둥글게 잡습니다.",
    "skills": [
      "broth",
      "knife",
      "seasoning"
    ],
    "tags": []
  },
  {
    "id": "bulgogi",
    "title": "간단 소불고기",
    "emoji": "🥩",
    "cuisine": "한식",
    "img": "img/bulgogi.jpg",
    "category": "메인",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "간장 대신 액젓으로 간을 하고 설탕을 가장 먼저 버무리는, 간단하지만 감칠맛이 깊은 소불고기입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6941945"
    },
    "ingredients": [
      {
        "name": "소고기 불고기감",
        "amount": 500,
        "unit": "g"
      },
      {
        "name": "설탕",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "줌",
        "note": "썬 것"
      },
      {
        "name": "액젓",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "1~2큰술"
      }
    ],
    "steps": [
      {
        "text": "불고기감을 볼에 담고 가위로 먹기 좋게 자릅니다(도마에 기름이 묻지 않음)."
      },
      {
        "text": "설탕을 먼저 넣고 고기에 고루 버무립니다."
      },
      {
        "text": "다진 마늘과 썬 대파를 넣고 섞은 뒤 액젓으로 간을 합니다."
      },
      {
        "text": "참기름을 두르고 채 썬 양파를 넣어 한 번 더 버무립니다."
      },
      {
        "text": "기름 두르지 않은 팬을 중불로 달군 뒤 양념한 고기를 넣고 집게로 뒤적이며 익힙니다."
      }
    ],
    "tip": "설탕을 다른 양념보다 먼저 버무려야 단맛이 고기에 잘 배고, 간장 대신 액젓을 쓰면 감칠맛이 살아납니다.",
    "skills": [
      "meat",
      "sauce",
      "measure"
    ],
    "tags": []
  },
  {
    "id": "jeyuk",
    "title": "달큰 매콤 제육볶음",
    "emoji": "🌶️",
    "cuisine": "한식",
    "img": "img/jeyuk.jpg",
    "category": "메인",
    "time": 60,
    "level": "보통",
    "servings": 2,
    "desc": "고기를 먼저 볶다가 설탕으로 단맛을 코팅한 뒤 양념장을 넣는 순서가 핵심인 제육볶음입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6831543"
    },
    "ingredients": [
      {
        "name": "제육용 돼지고기",
        "amount": 600,
        "unit": "g"
      },
      {
        "name": "양배추",
        "amount": 0.2,
        "unit": "통"
      },
      {
        "name": "당근",
        "amount": 0.33,
        "unit": "개"
      },
      {
        "name": "버섯",
        "amount": 1,
        "unit": "줌"
      },
      {
        "name": "청양고추",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고추장",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "굴소스",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "간장",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "올리고당",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "맛술(또는 소주)·마늘·후추",
        "amount": null,
        "unit": "",
        "note": "밑간용, 분량 미기재"
      }
    ],
    "steps": [
      {
        "text": "돼지고기에 맛술(또는 소주)·마늘·후추로 밑간해 잡내를 뺍니다.",
        "timer": 30
      },
      {
        "text": "채소는 모두 먹기 좋은 크기로 썰고, 양념장 재료는 미리 섞어 둡니다."
      },
      {
        "text": "팬에 고기를 넣고 핏기가 없어질 때까지 볶습니다."
      },
      {
        "text": "설탕을 넣어 고기에 단맛이 배도록 조금 더 볶은 뒤 양념장을 넣어 고루 섞습니다."
      },
      {
        "text": "대파·고추를 뺀 채소를 넣고 숨이 죽을 때까지 볶습니다."
      },
      {
        "text": "마지막에 대파와 고추를 넣고 바로 불을 끕니다."
      }
    ],
    "tip": "양념장보다 설탕을 먼저 넣어 고기를 볶아 단맛을 입히는 것이 포인트이며, 원 레시피는 단맛이 강한 편이라 입맛에 맞게 줄여도 됩니다.",
    "skills": [
      "meat",
      "sauce",
      "heat",
      "measure"
    ],
    "tags": []
  },
  {
    "id": "gyeran-mari",
    "title": "도톰 계란말이",
    "emoji": "🥚",
    "cuisine": "한식",
    "img": "img/gyeran-mari.jpg",
    "category": "반찬",
    "time": 10,
    "level": "쉬움",
    "servings": 2,
    "desc": "달걀물에 설탕을 소금과 같은 양으로 넣어 비린 맛을 잡고, 세 번에 나눠 부어 도톰하게 마는 계란말이입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6879106"
    },
    "ingredients": [
      {
        "name": "달걀",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 0.17,
        "unit": "개",
        "note": "1/6개"
      },
      {
        "name": "쪽파",
        "amount": 4,
        "unit": "대"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "쪽파는 송송 썰고 당근은 잘게 다집니다."
      },
      {
        "text": "달걀을 풀어 채소를 넣고 설탕·소금으로 간해 잘 섞습니다."
      },
      {
        "text": "팬에 기름을 두르고 키친타월로 얇게 펴 바른 뒤 약불로 줄입니다."
      },
      {
        "text": "달걀물 1/3을 붓고 익으면 한쪽으로 말아 밀고, 나머지도 두 번에 나눠 부어 같은 방법으로 맙니다."
      },
      {
        "text": "뒤집개로 눌러 모양을 잡고 옆면까지 익힙니다."
      },
      {
        "text": "한 김 식힌 뒤 썰면 단면이 깔끔합니다."
      }
    ],
    "tip": "설탕을 소금과 같은 양만큼 넣으면 달걀 비린내가 가려지고, 기름은 키친타월로 닦아 얇게만 남겨야 매끈하게 말립니다.",
    "skills": [
      "egg",
      "heat"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "sigeumchi-namul",
    "title": "시금치나물",
    "emoji": "🥬",
    "cuisine": "한식",
    "img": "img/sigeumchi-namul.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "소금물에 시금치를 아주 짧게 데쳐 국간장과 참기름으로만 담백하게 무치는 기본 나물입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6862530"
    },
    "ingredients": [
      {
        "name": "시금치",
        "amount": 1,
        "unit": "단"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "큰술",
        "note": "데칠 때"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "국간장",
        "amount": 2,
        "unit": "큰술",
        "note": "1큰술부터 넣고 간 보며 추가"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "깨소금 또는 통깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "시금치는 뿌리 쪽 흙이 남지 않게 깨끗이 씻습니다."
      },
      {
        "text": "끓는 물에 소금을 넣고 시금치를 20~40초만 데친 뒤 바로 건집니다."
      },
      {
        "text": "찬물에 헹궈 식힌 뒤 물기를 꼭 짜고 반으로 자릅니다."
      },
      {
        "text": "다진 마늘·국간장·참기름·깨를 넣고 조물조물 무칩니다."
      },
      {
        "text": "간을 보고 부족하면 소금으로 맞춥니다."
      }
    ],
    "tip": "국간장은 시금치 양에 따라 1큰술만 먼저 넣고 맛을 본 뒤 더하는 것이 실패하지 않는 방법입니다.",
    "skills": [
      "veggie",
      "seasoning",
      "pantry"
    ],
    "tags": []
  },
  {
    "id": "bibimbap",
    "title": "볶음고추장 비빔밥",
    "emoji": "🍚",
    "cuisine": "한식",
    "img": "img/bibimbap.jpg",
    "category": "밥·면",
    "time": 30,
    "level": "쉬움",
    "servings": 1,
    "desc": "다진 소고기와 양파·대파를 볶아 만든 볶음고추장 하나로 간단히 비벼 먹는 비빔밥입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6981296"
    },
    "servingsNote": "볶음고추장은 6인분 이상 만들어 두고 비빔밥 1그릇에 1~2큰술 사용",
    "ingredients": [
      {
        "name": "다진 소고기",
        "amount": 50,
        "unit": "g",
        "note": "볶음고추장용, 50~150g"
      },
      {
        "name": "고추장",
        "amount": 100,
        "unit": "g",
        "note": "볶음고추장용"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개",
        "note": "작은 것, 볶음고추장용"
      },
      {
        "name": "대파",
        "amount": 15,
        "unit": "cm",
        "note": "볶음고추장용"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술",
        "note": "볶음고추장용"
      },
      {
        "name": "설탕",
        "amount": 1.5,
        "unit": "큰술",
        "note": "볶음고추장용"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술",
        "note": "볶음고추장용"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술",
        "note": "2~3큰술"
      },
      {
        "name": "밥",
        "amount": 1,
        "unit": "공기"
      },
      {
        "name": "볶음고추장",
        "amount": 1,
        "unit": "큰술",
        "note": "1~2큰술"
      },
      {
        "name": "새싹채소",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "달걀",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "양파와 대파를 잘게 다집니다."
      },
      {
        "text": "팬에 기름을 두르고 양파·대파·다진 소고기·다진 마늘을 중불에서 고기가 익고 양파가 투명해질 때까지 볶습니다."
      },
      {
        "text": "진간장과 설탕을 넣고 중약불에서 더 볶습니다."
      },
      {
        "text": "고추장을 넣고 약불에서 눌어붙지 않게 저어 가며 볶아 볶음고추장을 완성합니다.",
        "timer": 5
      },
      {
        "text": "새싹채소는 씻어 물기를 빼고 달걀은 프라이합니다."
      },
      {
        "text": "밥 위에 볶음고추장·새싹채소·달걀프라이를 올리고 참기름을 둘러 비빕니다."
      }
    ],
    "tip": "고추장은 맨 마지막에 넣고 약불에서 볶아야 타지 않으며, 만들어 둔 볶음고추장은 냉장 2~3주 보관해 두고 쓸 수 있습니다.",
    "skills": [
      "rice",
      "veggie",
      "sauce",
      "pantry"
    ],
    "tags": []
  },
  {
    "id": "kimchi-bokkeumbap",
    "title": "김치볶음밥",
    "emoji": "🍳",
    "cuisine": "한식",
    "img": "img/kimchi-bokkeumbap.jpg",
    "category": "밥·면",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "파기름에 멸치액젓과 설탕을 먼저 눌려 감칠맛을 낸 뒤 김치를 볶는 '어남선생' 스타일 김치볶음밥입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/7030515"
    },
    "ingredients": [
      {
        "name": "김치",
        "amount": 1.5,
        "unit": "컵"
      },
      {
        "name": "밥",
        "amount": 2,
        "unit": "공기"
      },
      {
        "name": "다진 대파",
        "amount": 3,
        "unit": "큰술",
        "note": "3~4큰술"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술",
        "note": "2~3큰술"
      },
      {
        "name": "김칫국물",
        "amount": 0.5,
        "unit": "컵"
      },
      {
        "name": "멸치액젓",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "2~3꼬집"
      },
      {
        "name": "김가루",
        "amount": null,
        "unit": "",
        "note": "고명용, 약간"
      }
    ],
    "steps": [
      {
        "text": "김치는 썰고 대파는 잘게 다집니다."
      },
      {
        "text": "팬에 기름과 다진 파를 넣고 지글지글 소리가 나며 향이 날 때까지 볶아 파기름을 냅니다."
      },
      {
        "text": "멸치액젓과 설탕을 팬에 넣어 살짝 눌린 뒤 김치를 넣고 불을 줄여 어우러지게 볶습니다."
      },
      {
        "text": "밥을 넣고 뭉치지 않게 꾹꾹 눌러 가며 섞습니다."
      },
      {
        "text": "김칫국물을 부어 칼칼한 맛을 더하고, 잠시 뒤적이지 않고 두어 맛이 배게 합니다."
      },
      {
        "text": "따로 달걀프라이를 만들어 올리고 김가루를 뿌려 냅니다."
      }
    ],
    "tip": "김치보다 액젓과 설탕을 먼저 뜨거운 파기름에 넣어 살짝 눌리면 감칠맛과 불향이 살아납니다.",
    "skills": [
      "rice",
      "egg",
      "heat",
      "pantry"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "janchi-guksu",
    "title": "잔치국수",
    "emoji": "🍜",
    "cuisine": "한식",
    "img": "img/janchi-guksu.jpg",
    "category": "밥·면",
    "time": 40,
    "level": "쉬움",
    "servings": 2,
    "desc": "멸치·다시마 국물에 채소를 넣어 끓이고 달걀을 풀어 마무리한 뒤 진간장 양념장으로 간을 더하는 잔치국수입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6980895"
    },
    "ingredients": [
      {
        "name": "소면",
        "amount": 100,
        "unit": "g",
        "note": "1인 기준"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "애호박",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "표고버섯",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 30,
        "unit": "g"
      },
      {
        "name": "달걀",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "물",
        "amount": 1300,
        "unit": "ml",
        "note": "육수용"
      },
      {
        "name": "국간장",
        "amount": 5,
        "unit": "큰술",
        "note": "5~6큰술, 육수용"
      },
      {
        "name": "다시마",
        "amount": 5,
        "unit": "g",
        "note": "육수용"
      },
      {
        "name": "국물용 멸치",
        "amount": 1,
        "unit": "줌",
        "note": "육수용"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "진간장",
        "amount": 4,
        "unit": "큰술",
        "note": "4~5큰술, 양념장"
      },
      {
        "name": "대파",
        "amount": 0.33,
        "unit": "대",
        "note": "양념장"
      },
      {
        "name": "고춧가루",
        "amount": 0.5,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "깨",
        "amount": 0.5,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "g",
        "note": "약 1/6큰술, 양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 0.33,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "청양고추",
        "amount": 1,
        "unit": "개",
        "note": "양념장"
      }
    ],
    "steps": [
      {
        "text": "진간장·설탕·고춧가루·마늘·다진 대파·청양고추·참기름·깨를 섞어 양념장을 만듭니다."
      },
      {
        "text": "양파·애호박·당근은 채 썰고 표고는 얇게 썰며, 멸치는 머리와 내장을 뗍니다."
      },
      {
        "text": "소면을 중강불에서 저어 가며 삶은 뒤 찬물에 여러 번 헹궈 건집니다.",
        "timer": 4
      },
      {
        "text": "물에 멸치와 다시마를 넣고 끓이다가 끓기 시작하면 다시마를 건집니다."
      },
      {
        "text": "채소를 넣고 끓인 뒤 멸치를 건져 내고 국간장과 소금으로 간합니다.",
        "timer": 10
      },
      {
        "text": "달걀물을 가늘게 둘러 넣고 바로 불을 끕니다."
      },
      {
        "text": "그릇에 국수를 담고 국물을 부은 뒤 후추를 뿌려 양념장과 함께 냅니다."
      }
    ],
    "tip": "국물은 국간장으로 간을 하되 맑게 내고 싶으면 국간장을 줄이고 소금으로 간을 맞추며, 부족한 간은 양념장으로 각자 조절합니다.",
    "skills": [
      "noodle",
      "broth"
    ],
    "tags": []
  },
  {
    "id": "haemul-pajeon",
    "title": "해물파전",
    "emoji": "🥞",
    "cuisine": "한식",
    "img": "img/haemul-pajeon.jpg",
    "category": "간식·전",
    "time": 15,
    "level": "쉬움",
    "servings": 1,
    "desc": "부침가루에 튀김가루를 섞어 바삭함을 살리고, 반죽을 얇게 깐 위에 파와 해물을 올린 뒤 다시 반죽을 덮는 해물파전입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6838188"
    },
    "servingsNote": "1인분(전 2장)",
    "ingredients": [
      {
        "name": "쪽파(골파)",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "감자",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": "생략 가능"
      },
      {
        "name": "해산물(오징어·새우·홍합)",
        "amount": 1,
        "unit": "컵",
        "note": "종이컵(180ml)"
      },
      {
        "name": "고추",
        "amount": null,
        "unit": "",
        "note": "조금"
      },
      {
        "name": "애호박·당근",
        "amount": null,
        "unit": "",
        "note": "약간, 생략 가능"
      },
      {
        "name": "부침가루",
        "amount": 1.5,
        "unit": "컵",
        "note": "종이컵(180ml)"
      },
      {
        "name": "튀김가루",
        "amount": 0.5,
        "unit": "컵",
        "note": "종이컵(180ml), 생략 가능"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "조금"
      },
      {
        "name": "설탕",
        "amount": null,
        "unit": "",
        "note": "조금"
      },
      {
        "name": "물",
        "amount": 1,
        "unit": "컵",
        "note": "종이컵(180ml)"
      }
    ],
    "steps": [
      {
        "text": "채소는 모두 가늘게 채 썰고 해산물도 손질해 둡니다."
      },
      {
        "text": "부침가루·튀김가루·설탕·소금에 물을 넣고 멍울 없이 반죽합니다."
      },
      {
        "text": "팬에 기름을 넉넉히 달군 뒤 반죽 한 국자를 얇게 펴고 파를 깔아 줍니다."
      },
      {
        "text": "나머지 재료를 올리고 가장자리에 기름을 1~2큰술 더 두른 뒤 남은 반죽을 위에 덮습니다."
      },
      {
        "text": "중불에서 바닥이 노릇해지면 뒤집어 반대쪽도 노릇하게 지집니다."
      }
    ],
    "tip": "부침가루에 튀김가루를 섞어 바삭함을 높이고, 도톰하게 원하면 달걀 하나를 풀어 전 가장자리에 둘러 줍니다.",
    "skills": [
      "seafood",
      "heat"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "tteokbokki",
    "title": "분식점 떡볶이",
    "emoji": "🍢",
    "cuisine": "한식",
    "img": "img/tteokbokki.jpg",
    "category": "간식·전",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "육수 없이 물에 고추장·고춧가루·간장·설탕만 넣고 졸이는, 설탕 단맛이 앞서는 분식집 스타일 떡볶이입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6894096"
    },
    "ingredients": [
      {
        "name": "떡볶이 떡",
        "amount": 2,
        "unit": "컵"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "컵"
      },
      {
        "name": "대파",
        "amount": 0.5,
        "unit": "대"
      },
      {
        "name": "통깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "고추장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "간장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "어묵",
        "amount": null,
        "unit": "",
        "note": "선택 재료, 분량 미기재"
      }
    ],
    "steps": [
      {
        "text": "센불에 물을 끓이며 떡을 넣습니다(냉동 떡은 잠시 해동)."
      },
      {
        "text": "물이 끓으면 고추장·고춧가루·간장·설탕을 모두 넣고 잘 풀어 줍니다."
      },
      {
        "text": "국물이 걸쭉해질 때까지 저어 가며 졸입니다."
      },
      {
        "text": "대파를 가위로 잘라 넣고 통깨를 뿌려 마무리합니다."
      }
    ],
    "tip": "설탕을 고추장보다 많이 넣어 분식집 특유의 단맛을 내는 것이 포인트이며, 단 것이 싫으면 설탕만 줄이면 됩니다.",
    "skills": [
      "sauce",
      "heat",
      "measure"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "honey-toast",
    "title": "길거리 토스트",
    "emoji": "🍞",
    "cuisine": "한식",
    "img": "img/honey-toast.jpg",
    "category": "간식·전",
    "time": 30,
    "level": "쉬움",
    "servings": 2,
    "desc": "채소를 듬뿍 넣은 달걀부침에 설탕과 케첩을 뿌려 내는 추억의 길거리 토스트입니다.",
    "source": {
      "title": "만개의레시피 참고 레시피",
      "url": "https://www.10000recipe.com/recipe/6874058"
    },
    "ingredients": [
      {
        "name": "식빵",
        "amount": 4,
        "unit": "장"
      },
      {
        "name": "달걀",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "양배추",
        "amount": 1,
        "unit": "줌"
      },
      {
        "name": "당근",
        "amount": 0.2,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대"
      },
      {
        "name": "슬라이스 치즈",
        "amount": 2,
        "unit": "장"
      },
      {
        "name": "맛술",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "케첩",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "달걀 3개를 곱게 풀고 맛술 1큰술을 넣어 비린내를 잡습니다."
      },
      {
        "text": "양배추·당근·대파를 모두 가늘게 채 썰어 달걀물에 섞습니다."
      },
      {
        "text": "기름 두른 팬에 달걀 반죽을 두 장으로 나눠 부칩니다."
      },
      {
        "text": "같은 팬에 식빵을 노릇하게 굽습니다."
      },
      {
        "text": "구운 식빵 위에 달걀부침을 빵 크기에 맞춰 올리고 설탕을 솔솔 뿌립니다."
      },
      {
        "text": "케첩을 지그재그로 뿌리고 치즈를 올린 뒤 나머지 빵을 덮어 냅니다."
      }
    ],
    "tip": "달걀물에 맛술을 꼭 넣어 비린내를 잡고, 설탕+케첩 조합이 길거리 맛의 핵심입니다.",
    "skills": [
      "egg",
      "heat"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "miyeok-guk",
    "title": "소고기 미역국",
    "emoji": "🥣",
    "img": "img/miyeok-guk.jpg",
    "cuisine": "한식",
    "category": "국·찌개",
    "time": 40,
    "level": "쉬움",
    "servings": 3,
    "desc": "참기름에 소고기와 미역을 달달 볶은 뒤 푹 끓이는 기본 국. 불 조절과 국간장 간 맞추기를 익히기 좋아요.",
    "ingredients": [
      {
        "name": "마른 미역",
        "amount": 10,
        "unit": "g",
        "note": "한 줌"
      },
      {
        "name": "소고기 국거리",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "국간장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 6,
        "unit": "컵",
        "note": "종이컵 기준"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "마른 미역을 찬물에 담가 불립니다. 10g 이 한 냄비 가득 불어나니 많이 넣지 마세요.",
        "timer": 15
      },
      {
        "text": "불린 미역을 바락바락 주물러 2~3번 헹군 뒤 물기를 꼭 짜고 먹기 좋게 자릅니다."
      },
      {
        "text": "냄비에 참기름을 두르고 중불에서 소고기를 볶다가 겉이 회색으로 변하면 미역과 국간장 1큰술을 넣어 함께 볶습니다.",
        "timer": 3
      },
      {
        "text": "물을 붓고 센불로 끓어오르면 중약불로 줄여 뭉근하게 끓입니다.",
        "timer": 20
      },
      {
        "text": "다진 마늘과 남은 국간장을 넣고, 맛을 본 뒤 부족한 간은 소금으로 맞춥니다."
      }
    ],
    "tip": "국간장으로 간을 다 맞추면 색이 탁해져요. 국간장은 2큰술까지만 넣고 나머지는 소금으로 채우세요.",
    "skills": [
      "seasoning",
      "heat",
      "measure",
      "pantry"
    ],
    "tags": []
  },
  {
    "id": "gyeran-jjim",
    "title": "폭신 뚝배기 계란찜",
    "emoji": "🍮",
    "img": "img/gyeran-jjim.jpg",
    "cuisine": "한식",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "달걀물을 저어가며 익히다가 뚜껑을 덮어 부풀리는 계란찜. 약불 다루는 연습에 딱 맞아요.",
    "ingredients": [
      {
        "name": "달걀",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "물",
        "amount": 150,
        "unit": "ml",
        "note": "달걀과 같은 양"
      },
      {
        "name": "새우젓",
        "amount": 0.5,
        "unit": "큰술",
        "note": "또는 소금 두 꼬집"
      },
      {
        "name": "대파",
        "amount": 0.2,
        "unit": "대"
      },
      {
        "name": "참기름",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "달걀을 그릇에 깨서 알끈이 보이지 않을 때까지 충분히 풀고, 체에 한 번 거르면 더 부드러워요."
      },
      {
        "text": "물과 다진 새우젓을 넣어 섞습니다. 대파는 잘게 썹니다."
      },
      {
        "text": "뚝배기에 달걀물을 붓고 중불에서 숟가락으로 바닥을 긁듯 계속 저어 몽글몽글해질 때까지 익힙니다.",
        "timer": 2
      },
      {
        "text": "대파를 올리고 불을 가장 약하게 줄인 뒤, 뚜껑을 덮어 부풀어 오를 때까지 둡니다.",
        "timer": 3
      },
      {
        "text": "불을 끄고 참기름과 깨를 뿌려 뚝배기째 냅니다."
      }
    ],
    "tip": "뚝배기가 없으면 전자레인지용 그릇에 담아 랩을 씌우고 구멍을 낸 뒤 1분씩 끊어 3분 정도 돌리세요.",
    "skills": [
      "egg",
      "heat"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "eomuk-bokkeum",
    "title": "달달 간장 어묵볶음",
    "emoji": "🍥",
    "img": "img/eomuk-bokkeum.jpg",
    "cuisine": "한식",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 3,
    "desc": "어묵을 한 번 데쳐 기름기를 빼고 간장 양념에 볶는 도시락 단골 반찬. 양념장 비율을 익히기 좋아요.",
    "ingredients": [
      {
        "name": "어묵",
        "amount": 200,
        "unit": "g",
        "note": "사각어묵 4장"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 20,
        "unit": "g",
        "note": "선택"
      },
      {
        "name": "진간장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "어묵은 한입 크기로 썰고, 양파·당근은 채 썹니다."
      },
      {
        "text": "끓는 물에 어묵을 잠깐 데쳐 체에 밭칩니다. 기름기와 잡내가 빠져요.",
        "timer": 0.5
      },
      {
        "text": "진간장·설탕·다진 마늘·물을 미리 섞어 양념장을 만듭니다."
      },
      {
        "text": "팬에 식용유를 두르고 중불에서 양파·당근을 볶다가 어묵을 넣고 함께 볶습니다.",
        "timer": 1
      },
      {
        "text": "양념장을 붓고 국물이 거의 졸아들 때까지 볶습니다.",
        "timer": 2
      },
      {
        "text": "불을 끄고 물엿과 깨를 넣어 윤기 나게 버무립니다."
      }
    ],
    "tip": "물엿은 불을 끈 뒤에 넣어야 딱딱하게 굳지 않아요. 매콤하게 먹으려면 고춧가루 ½큰술을 양념장에 더하세요.",
    "skills": [
      "sauce",
      "knife"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "dakbokkeumtang",
    "title": "감자 듬뿍 닭볶음탕",
    "emoji": "🍗",
    "img": "img/dakbokkeumtang.jpg",
    "cuisine": "한식",
    "category": "메인",
    "time": 50,
    "level": "보통",
    "servings": 3,
    "desc": "닭을 한 번 데친 뒤 매콤한 양념에 감자와 함께 졸이는 한 냄비 요리. 재료를 넣는 순서만 지키면 실패가 없어요.",
    "ingredients": [
      {
        "name": "닭 볶음탕용",
        "amount": 1,
        "unit": "kg",
        "note": "한 마리"
      },
      {
        "name": "감자",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대"
      },
      {
        "name": "청양고추",
        "amount": 1,
        "unit": "개",
        "note": "선택"
      },
      {
        "name": "고추장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 5,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 3,
        "unit": "컵"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "감자·당근은 큼직하게, 양파는 4~6등분, 대파·고추는 어슷 썹니다."
      },
      {
        "text": "닭은 끓는 물에 넣어 겉이 하얗게 될 때까지 데친 뒤 찬물에 헹궈 기름과 불순물을 씻어냅니다.",
        "timer": 5
      },
      {
        "text": "고추장·고춧가루·진간장·설탕·다진 마늘·후추를 섞어 양념장을 만듭니다."
      },
      {
        "text": "냄비에 닭·물·양념장을 넣고 센불에서 끓입니다.",
        "timer": 10
      },
      {
        "text": "감자·당근을 넣고 중불로 줄여 감자가 젓가락으로 쑥 들어갈 때까지 끓입니다. 가끔 바닥을 저어 주세요.",
        "timer": 15
      },
      {
        "text": "양파·대파·고추를 넣고 국물이 자작해질 때까지 조금 더 끓입니다.",
        "timer": 5
      }
    ],
    "tip": "닭 껍질 쪽 기름이 싫다면 데치기 전에 가위로 껍질 일부를 잘라내세요. 국물이 너무 졸면 물을 ½컵씩 보충합니다.",
    "skills": [
      "meat",
      "sauce",
      "knife",
      "hygiene"
    ],
    "tags": []
  },
  {
    "id": "tomato-pasta",
    "title": "기본 토마토 스파게티",
    "emoji": "🍝",
    "img": "img/tomato-pasta.jpg",
    "cuisine": "양식",
    "category": "파스타",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "시판 토마토소스에 볶은 양파·마늘을 더해 깊은 맛을 내는 첫 파스타. 면 삶기와 면수 활용을 배워요.",
    "ingredients": [
      {
        "name": "스파게티",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "토마토 파스타소스",
        "amount": 300,
        "unit": "g",
        "note": "시판"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "마늘",
        "amount": 3,
        "unit": "쪽"
      },
      {
        "name": "올리브유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": 1,
        "unit": "큰술",
        "note": "면 삶는 물용"
      },
      {
        "name": "파마산 치즈",
        "amount": null,
        "unit": "",
        "note": "취향껏"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "큰 냄비에 물 2L 를 끓이고 소금 1큰술을 넣습니다. 양파는 잘게 썰고 마늘은 편 썹니다."
      },
      {
        "text": "물이 팔팔 끓으면 스파게티를 펼쳐 넣고 포장지 시간보다 1분 짧게 삶습니다. 처음 1분은 붙지 않게 저어 주세요.",
        "timer": 8
      },
      {
        "text": "면이 삶아지는 동안 팬에 올리브유를 두르고 중약불에서 마늘·양파를 투명해질 때까지 볶습니다.",
        "timer": 3
      },
      {
        "text": "토마토소스를 붓고 약불에서 보글보글 데웁니다. 면수는 버리기 전에 한 국자 떠 둡니다."
      },
      {
        "text": "건진 면과 면수 반 국자를 소스에 넣고 센불에서 섞어 소스가 면에 붙게 합니다.",
        "timer": 1
      },
      {
        "text": "접시에 담고 파마산 치즈와 후추를 뿌립니다."
      }
    ],
    "tip": "소스가 뻑뻑하면 면수를 조금씩 더하세요. 면수의 전분과 소금기가 소스를 면에 착 붙게 해 줍니다.",
    "skills": [
      "noodle",
      "heat",
      "knife"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "aglio-olio",
    "title": "마늘 듬뿍 알리오 올리오",
    "emoji": "🧄",
    "img": "img/aglio-olio.jpg",
    "cuisine": "양식",
    "category": "파스타",
    "time": 20,
    "level": "쉬움",
    "servings": 1,
    "desc": "재료는 단순하지만 마늘을 약불에서 천천히 익히는 것이 전부인 파스타. 불 조절 연습용으로 최고예요.",
    "ingredients": [
      {
        "name": "스파게티",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "마늘",
        "amount": 6,
        "unit": "쪽"
      },
      {
        "name": "올리브유",
        "amount": 5,
        "unit": "큰술"
      },
      {
        "name": "페페론치노",
        "amount": 3,
        "unit": "개",
        "note": "또는 마른 청양고추"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "큰술",
        "note": "면 삶는 물용"
      },
      {
        "name": "면수",
        "amount": 1,
        "unit": "국자"
      },
      {
        "name": "파슬리",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "물 1L 에 소금 ½큰술을 넣어 끓이고, 마늘은 얇게 편 썹니다."
      },
      {
        "text": "스파게티를 넣고 포장지 시간보다 1분 짧게 삶습니다.",
        "timer": 7
      },
      {
        "text": "차가운 팬에 올리브유와 마늘을 함께 넣고 약불에서 마늘이 연한 갈색이 될 때까지 천천히 익힙니다. 진한 갈색이 되면 쓴맛이 나요.",
        "timer": 3
      },
      {
        "text": "페페론치노를 손으로 부숴 넣고 10초만 볶습니다."
      },
      {
        "text": "면과 면수 한 국자를 넣고 팬을 흔들며 섞어 기름과 면수가 뽀얗게 어우러지게 합니다.",
        "timer": 1
      },
      {
        "text": "맛을 보고 싱거우면 소금을 조금 더하고 파슬리를 뿌립니다."
      }
    ],
    "tip": "기름이 뜨거운 상태에서 마늘을 넣으면 금방 타요. 반드시 찬 기름에 마늘부터 넣고 불을 켜세요.",
    "skills": [
      "noodle",
      "heat"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "cream-pasta",
    "title": "베이컨 크림 파스타",
    "emoji": "🥛",
    "img": "img/cream-pasta.jpg",
    "cuisine": "양식",
    "category": "파스타",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "생크림과 우유를 반반 섞어 느끼하지 않게 만든 크림 파스타. 소스 농도 맞추는 감을 익혀요.",
    "ingredients": [
      {
        "name": "스파게티",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "베이컨",
        "amount": 4,
        "unit": "줄"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "마늘",
        "amount": 3,
        "unit": "쪽"
      },
      {
        "name": "생크림",
        "amount": 200,
        "unit": "ml"
      },
      {
        "name": "우유",
        "amount": 200,
        "unit": "ml"
      },
      {
        "name": "파마산 치즈",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": 1,
        "unit": "큰술",
        "note": "면 삶는 물용"
      },
      {
        "name": "버섯",
        "amount": 1,
        "unit": "줌",
        "note": "선택"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "물 2L 에 소금 1큰술을 넣어 끓이고, 베이컨은 2cm 폭, 양파는 채, 마늘은 편으로 썹니다."
      },
      {
        "text": "스파게티를 포장지 시간보다 1분 짧게 삶습니다.",
        "timer": 7
      },
      {
        "text": "팬에 기름 없이 베이컨을 중불로 볶아 기름을 내고, 그 기름에 양파·마늘·버섯을 볶습니다.",
        "timer": 3
      },
      {
        "text": "생크림과 우유를 붓고 약불에서 가장자리가 보글거릴 때까지 데웁니다. 센불이면 우유가 분리돼요.",
        "timer": 2
      },
      {
        "text": "면을 넣고 소스가 면에 묻을 정도로 걸쭉해질 때까지 졸입니다.",
        "timer": 2
      },
      {
        "text": "불을 끄고 파마산 치즈와 후추를 넣어 섞고, 짜기 전에 맛부터 봅니다."
      }
    ],
    "tip": "베이컨과 치즈가 짜서 소금은 마지막에 맛을 보고 넣으세요. 식으면 금방 되직해지니 접시도 미리 데워 두면 좋아요.",
    "skills": [
      "noodle",
      "heat",
      "seasoning"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "omurice",
    "title": "케첩 오므라이스",
    "emoji": "🍳",
    "img": "img/omurice.jpg",
    "cuisine": "양식",
    "category": "메인",
    "time": 25,
    "level": "쉬움",
    "servings": 1,
    "desc": "케첩 볶음밥 위에 반숙 달걀을 덮는 경양식 메뉴. 남은 밥과 냉장고 재료로 만들 수 있어요.",
    "ingredients": [
      {
        "name": "밥",
        "amount": 1,
        "unit": "공기"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 0.3,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 20,
        "unit": "g"
      },
      {
        "name": "햄",
        "amount": 50,
        "unit": "g",
        "note": "또는 소시지"
      },
      {
        "name": "케첩",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "우유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "버터",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "양파·당근·햄을 밥알 크기로 잘게 썹니다."
      },
      {
        "text": "팬에 식용유를 두르고 중불에서 당근→양파→햄 순서로 볶습니다.",
        "timer": 2
      },
      {
        "text": "밥과 케첩 2큰술을 넣고 밥알이 뭉치지 않게 주걱으로 자르듯 볶아 접시에 타원형으로 담습니다.",
        "timer": 2
      },
      {
        "text": "달걀에 우유·소금을 넣어 풀고, 팬을 닦은 뒤 약불에 버터나 기름을 둘러 달걀물을 붓습니다."
      },
      {
        "text": "젓가락으로 크게 몇 번 휘저어 윗면이 촉촉한 반숙일 때 불을 끕니다.",
        "timer": 1
      },
      {
        "text": "달걀을 밥 위에 미끄러지듯 덮고 남은 케첩을 뿌립니다."
      }
    ],
    "tip": "달걀은 약불에서 부드럽게! 다 익혀 버리면 밥을 감쌀 때 찢어져요. 처음엔 그냥 밥 위에 올리기만 해도 충분합니다.",
    "skills": [
      "egg",
      "rice",
      "knife"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "hamburg-steak",
    "title": "육즙 함박스테이크",
    "emoji": "🍔",
    "img": "img/hamburg-steak.jpg",
    "cuisine": "양식",
    "category": "메인",
    "time": 40,
    "level": "보통",
    "servings": 2,
    "desc": "소·돼지 다진 고기를 섞어 치댄 패티를 굽고 물을 부어 속까지 익히는 방법. 고기 익힘 확인법을 배워요.",
    "ingredients": [
      {
        "name": "다진 소고기",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "다진 돼지고기",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "빵가루",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "우유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "달걀",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "케첩",
        "amount": 3,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "돈가스소스",
        "amount": 3,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "버터",
        "amount": 10,
        "unit": "g",
        "note": "소스"
      }
    ],
    "steps": [
      {
        "text": "양파를 잘게 다져 기름 두른 팬에 갈색이 돌 때까지 볶은 뒤 완전히 식힙니다.",
        "timer": 3
      },
      {
        "text": "볼에 고기·식힌 양파·빵가루·우유·달걀·소금·후추를 넣고 끈기가 생길 때까지 1~2분 치댑니다."
      },
      {
        "text": "2등분해 손바닥으로 공 던지듯 주고받아 공기를 빼고, 1.5cm 두께로 납작하게 만든 뒤 가운데를 살짝 누릅니다."
      },
      {
        "text": "중불로 달군 팬에 올려 한 면당 갈색이 날 때까지 굽습니다.",
        "timer": 3
      },
      {
        "text": "뒤집은 뒤 물 3큰술을 붓고 뚜껑을 덮어 약불에서 속까지 익힙니다. 젓가락으로 찔러 맑은 육즙이 나오면 완성.",
        "timer": 6
      },
      {
        "text": "패티를 꺼낸 팬에 케첩·돈가스소스·설탕·물 3큰술·버터를 넣고 걸쭉하게 졸여 패티 위에 붓습니다.",
        "timer": 2
      }
    ],
    "tip": "가운데를 오목하게 눌러야 구울 때 가운데가 부풀지 않고 고르게 익어요. 붉은 육즙이 나오면 뚜껑을 덮고 2분 더!",
    "skills": [
      "meat",
      "heat",
      "knife"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "gambas",
    "title": "새우 감바스 알 아히요",
    "emoji": "🦐",
    "img": "img/gambas.jpg",
    "cuisine": "양식",
    "category": "메인",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "올리브유에 마늘과 새우를 익혀 빵에 찍어 먹는 스페인식 요리. 냉동 새우 다루는 법을 익혀요.",
    "ingredients": [
      {
        "name": "냉동 새우",
        "amount": 250,
        "unit": "g",
        "note": "중하 15마리 정도"
      },
      {
        "name": "마늘",
        "amount": 10,
        "unit": "쪽"
      },
      {
        "name": "올리브유",
        "amount": 150,
        "unit": "ml"
      },
      {
        "name": "페페론치노",
        "amount": 4,
        "unit": "개",
        "note": "또는 마른 청양고추"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "바게트",
        "amount": null,
        "unit": "",
        "note": "곁들임"
      },
      {
        "name": "파슬리",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "냉동 새우를 찬 소금물에 담가 해동합니다.",
        "timer": 10
      },
      {
        "text": "해동한 새우는 키친타월로 물기를 꼼꼼히 닦고 소금·후추를 살짝 뿌립니다. 물기가 남으면 기름이 튀어요."
      },
      {
        "text": "마늘은 반은 편 썰고 반은 통으로 둡니다."
      },
      {
        "text": "작은 팬에 올리브유와 마늘을 넣고 약불에서 마늘이 노릇해질 때까지 익힙니다.",
        "timer": 4
      },
      {
        "text": "페페론치노를 부숴 넣고 새우를 넣어 색이 주황빛으로 변할 때까지 익힙니다.",
        "timer": 3
      },
      {
        "text": "소금으로 간하고 파슬리를 뿌린 뒤, 구운 바게트를 곁들입니다."
      }
    ],
    "tip": "남은 기름은 버리지 말고 다음 날 알리오 올리오 기름으로 쓰면 새우 향이 그대로 살아나요.",
    "skills": [
      "seafood",
      "heat",
      "hygiene"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "french-toast",
    "title": "촉촉 프렌치토스트",
    "emoji": "🍞",
    "img": "img/french-toast.jpg",
    "cuisine": "양식",
    "category": "브런치",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "달걀물을 머금은 식빵을 버터에 굽는 간단한 브런치. 약불에서 천천히 굽는 감을 익혀요.",
    "ingredients": [
      {
        "name": "식빵",
        "amount": 4,
        "unit": "장"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "우유",
        "amount": 100,
        "unit": "ml"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "버터",
        "amount": 10,
        "unit": "g"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "한 꼬집"
      },
      {
        "name": "시나몬 가루",
        "amount": null,
        "unit": "",
        "note": "선택"
      },
      {
        "name": "메이플시럽",
        "amount": null,
        "unit": "",
        "note": "곁들임"
      }
    ],
    "steps": [
      {
        "text": "넓은 그릇에 달걀·우유·설탕·소금(있으면 시나몬)을 넣고 잘 풉니다."
      },
      {
        "text": "식빵을 앞뒤로 각각 10초 정도 담가 달걀물을 충분히 먹입니다."
      },
      {
        "text": "팬을 약불로 달구고 버터를 녹입니다. 버터가 갈색으로 타면 너무 센 불이에요."
      },
      {
        "text": "식빵을 올려 한 면이 노릇해질 때까지 굽습니다.",
        "timer": 2
      },
      {
        "text": "뒤집어 반대쪽도 노릇하게 굽습니다.",
        "timer": 2
      },
      {
        "text": "접시에 담아 메이플시럽이나 꿀, 과일을 곁들입니다."
      }
    ],
    "tip": "하루 지난 식빵이 달걀물을 더 잘 머금어요. 불이 세면 겉만 타고 속은 날달걀이 되니 꼭 약불!",
    "skills": [
      "egg",
      "heat"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "japanese-curry",
    "title": "일본식 카레라이스",
    "emoji": "🍛",
    "img": "img/japanese-curry.jpg",
    "cuisine": "이색",
    "category": "일본",
    "time": 40,
    "level": "쉬움",
    "servings": 4,
    "desc": "고형 카레 블록으로 만드는 진하고 달콤한 일본 가정식 카레. 깍둑썰기와 불 끄고 블록 녹이기가 핵심이에요.",
    "ingredients": [
      {
        "name": "고형 카레",
        "amount": 100,
        "unit": "g",
        "note": "블록 4조각, 약 반 팩"
      },
      {
        "name": "돼지고기",
        "amount": 200,
        "unit": "g",
        "note": "카레용 앞다리"
      },
      {
        "name": "감자",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 600,
        "unit": "ml"
      },
      {
        "name": "밥",
        "amount": 4,
        "unit": "공기"
      }
    ],
    "steps": [
      {
        "text": "감자·당근·고기는 한입 크기로 깍둑 썰고 양파는 채 썹니다."
      },
      {
        "text": "냄비에 식용유를 두르고 중불에서 양파를 갈색빛이 돌 때까지 볶습니다. 오래 볶을수록 단맛이 깊어져요.",
        "timer": 5
      },
      {
        "text": "고기를 넣어 겉면이 익으면 감자·당근을 넣고 1~2분 더 볶습니다."
      },
      {
        "text": "물을 붓고 끓어오르면 거품을 걷어낸 뒤 중약불에서 감자가 익을 때까지 끓입니다.",
        "timer": 15
      },
      {
        "text": "불을 끄고 카레 블록을 넣어 완전히 녹입니다. 끓는 상태에서 넣으면 덩어리가 져요."
      },
      {
        "text": "다시 약불로 바닥이 눌지 않게 저으며 걸쭉해질 때까지 끓여 밥에 곁들입니다.",
        "timer": 5
      }
    ],
    "tip": "하룻밤 지나면 더 맛있어요. 단, 감자가 든 카레는 상온에 두지 말고 식혀서 바로 냉장 보관하세요.",
    "skills": [
      "knife",
      "heat",
      "hygiene"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "id": "gyudon",
    "title": "규동 (소고기덮밥)",
    "emoji": "🥩",
    "img": "img/gyudon.jpg",
    "cuisine": "이색",
    "category": "일본",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "달짝지근한 간장 국물에 양파와 얇은 소고기를 살짝 끓여 밥에 올리는 일본식 덮밥. 20분이면 충분해요.",
    "ingredients": [
      {
        "name": "소고기 불고기감",
        "amount": 200,
        "unit": "g",
        "note": "또는 차돌박이"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "물",
        "amount": 150,
        "unit": "ml"
      },
      {
        "name": "진간장",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "맛술",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 생강",
        "amount": null,
        "unit": "",
        "note": "약간, 선택"
      },
      {
        "name": "밥",
        "amount": 2,
        "unit": "공기"
      },
      {
        "name": "쪽파",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "달걀노른자",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "양파는 0.5cm 두께로 채 썰고, 소고기는 키친타월로 핏물을 가볍게 눌러 닦습니다."
      },
      {
        "text": "냄비에 물·진간장·맛술·설탕(생강)을 넣고 끓입니다."
      },
      {
        "text": "양파를 넣고 숨이 죽을 때까지 끓입니다.",
        "timer": 3
      },
      {
        "text": "소고기를 한 장씩 펼쳐 넣고 젓가락으로 풀며 익힙니다. 떠오르는 거품은 걷어냅니다.",
        "timer": 3
      },
      {
        "text": "그릇에 밥을 담고 고기와 양파를 국물째 올린 뒤 쪽파를 뿌립니다. 노른자를 올리면 더 부드러워요."
      }
    ],
    "tip": "고기는 오래 끓이면 질겨져요. 색이 변하자마자 불을 끄세요. 간장·맛술 1:1 비율은 일본식 덮밥의 기본 양념입니다.",
    "skills": [
      "meat",
      "sauce",
      "rice"
    ],
    "tags": []
  },
  {
    "id": "oyakodon",
    "title": "오야코동 (닭고기 달걀덮밥)",
    "emoji": "🐔",
    "img": "img/oyakodon.jpg",
    "cuisine": "이색",
    "category": "일본",
    "time": 20,
    "level": "쉬움",
    "servings": 1,
    "desc": "닭고기와 달걀을 달큰한 간장 국물에 익혀 밥에 올리는 덮밥. 달걀을 반숙으로 멈추는 타이밍을 배워요.",
    "ingredients": [
      {
        "name": "닭다리살",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "물",
        "amount": 100,
        "unit": "ml"
      },
      {
        "name": "진간장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "맛술",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "밥",
        "amount": 1,
        "unit": "공기"
      },
      {
        "name": "쪽파",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "닭다리살은 한입 크기로, 양파는 채 썹니다. 달걀은 흰자와 노른자가 대충 섞일 정도로만 풉니다."
      },
      {
        "text": "작은 팬에 물·진간장·맛술·설탕을 넣고 끓으면 양파를 넣습니다."
      },
      {
        "text": "닭고기를 넣고 뒤집어 가며 속까지 익힙니다. 가장 두꺼운 조각을 잘라 분홍빛이 없는지 확인하세요.",
        "timer": 5
      },
      {
        "text": "달걀물의 ⅔를 둘러 붓고 가장자리가 익기 시작하면 나머지를 붓습니다."
      },
      {
        "text": "뚜껑을 덮고 약불에서 달걀이 반숙이 될 때까지만 둔 뒤 불을 끕니다.",
        "timer": 1
      },
      {
        "text": "밥 위에 미끄러지듯 올리고 쪽파를 뿌립니다."
      }
    ],
    "tip": "달걀을 두 번에 나눠 부으면 익은 부분과 촉촉한 부분이 함께 있어 식감이 좋아요.",
    "skills": [
      "egg",
      "meat",
      "rice"
    ],
    "tags": []
  },
  {
    "id": "pad-thai",
    "title": "새우 팟타이",
    "emoji": "🍜",
    "img": "img/pad-thai.jpg",
    "cuisine": "이색",
    "category": "태국",
    "time": 30,
    "level": "보통",
    "servings": 2,
    "desc": "불린 쌀국수를 새콤달콤한 소스에 볶는 태국 대표 볶음면. 구하기 어려운 재료는 마트 재료로 바꿨어요.",
    "ingredients": [
      {
        "name": "쌀국수",
        "amount": 150,
        "unit": "g",
        "note": "5mm 납작면"
      },
      {
        "name": "새우",
        "amount": 10,
        "unit": "마리"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "숙주",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "부추",
        "amount": 1,
        "unit": "줌",
        "note": "또는 쪽파"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "땅콩",
        "amount": 2,
        "unit": "큰술",
        "note": "다진 것"
      },
      {
        "name": "피시소스",
        "amount": 2,
        "unit": "큰술",
        "note": "또는 멸치액젓"
      },
      {
        "name": "굴소스",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "식초",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "라임",
        "amount": null,
        "unit": "",
        "note": "또는 레몬, 선택"
      }
    ],
    "steps": [
      {
        "text": "쌀국수를 미지근한 물에 담가 불립니다. 살짝 심이 남을 정도까지만 불려야 볶을 때 퍼지지 않아요.",
        "timer": 20
      },
      {
        "text": "피시소스·굴소스·설탕·식초·물을 섞어 소스를 만들고, 부추는 5cm 길이로 썹니다."
      },
      {
        "text": "팬에 식용유를 두르고 중불에서 마늘과 새우를 볶습니다.",
        "timer": 2
      },
      {
        "text": "재료를 한쪽으로 밀고 빈 곳에 달걀을 깨 넣어 스크램블한 뒤 섞습니다."
      },
      {
        "text": "물기 뺀 쌀국수와 소스를 넣고 센불에서 면이 소스를 흡수할 때까지 볶습니다. 면이 뻣뻣하면 물을 1~2큰술 더하세요.",
        "timer": 2
      },
      {
        "text": "숙주·부추를 넣고 30초만 더 볶아 접시에 담고 땅콩과 라임을 곁들입니다."
      }
    ],
    "tip": "태국 현지는 타마린드로 신맛을 내지만, 식초+설탕으로도 충분히 비슷한 새콤달콤함이 납니다.",
    "skills": [
      "noodle",
      "global",
      "seafood"
    ],
    "tags": []
  },
  {
    "id": "gapao-rice",
    "title": "가파오 라이스 (바질 돼지고기 덮밥)",
    "emoji": "🌿",
    "img": "img/gapao-rice.jpg",
    "cuisine": "이색",
    "category": "태국",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "다진 돼지고기를 굴소스·피시소스에 볶고 바질 향을 입혀 달걀프라이와 먹는 태국 길거리 덮밥이에요.",
    "ingredients": [
      {
        "name": "다진 돼지고기",
        "amount": 250,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "파프리카",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "마늘",
        "amount": 4,
        "unit": "쪽"
      },
      {
        "name": "청양고추",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "바질",
        "amount": 1,
        "unit": "줌",
        "note": "또는 깻잎"
      },
      {
        "name": "굴소스",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "피시소스",
        "amount": 1,
        "unit": "큰술",
        "note": "또는 멸치액젓"
      },
      {
        "name": "진간장",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.3,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "달걀",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "밥",
        "amount": 2,
        "unit": "공기"
      }
    ],
    "steps": [
      {
        "text": "마늘·청양고추는 다지고 양파·파프리카는 1cm 크기로 썹니다."
      },
      {
        "text": "팬에 식용유 2큰술을 넉넉히 두르고 달걀을 하나씩 깨 넣어 가장자리가 바삭한 반숙 프라이를 만듭니다.",
        "timer": 2
      },
      {
        "text": "팬에 남은 기름에 마늘·고추를 중불로 볶아 향을 냅니다."
      },
      {
        "text": "다진 돼지고기를 넣고 덩어리를 풀며 붉은 기가 없을 때까지 볶습니다.",
        "timer": 3
      },
      {
        "text": "양파·파프리카와 굴소스·피시소스·간장·설탕을 넣고 센불에서 빠르게 볶습니다.",
        "timer": 1
      },
      {
        "text": "불을 끄고 바질을 넣어 섞은 뒤 밥 위에 올리고 달걀프라이를 얹습니다."
      }
    ],
    "tip": "바질은 열에 약해 불을 끈 뒤 넣어야 향이 살아요. 바질이 없으면 깻잎을 채 썰어 넣어도 잘 어울립니다.",
    "skills": [
      "global",
      "meat",
      "egg"
    ],
    "tags": []
  },
  {
    "id": "mapo-tofu",
    "title": "마파두부",
    "emoji": "🌶️",
    "img": "img/mapo-tofu.jpg",
    "cuisine": "이색",
    "category": "중국",
    "time": 25,
    "level": "보통",
    "servings": 2,
    "desc": "두반장과 고춧가루로 낸 얼얼한 소스에 부드러운 두부를 졸이는 중국 가정식. 전분물 농도 맞추기를 배워요.",
    "ingredients": [
      {
        "name": "두부",
        "amount": 1,
        "unit": "모",
        "note": "약 380g"
      },
      {
        "name": "다진 돼지고기",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "대파",
        "amount": 0.5,
        "unit": "대"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 생강",
        "amount": null,
        "unit": "",
        "note": "약간, 선택"
      },
      {
        "name": "두반장",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 200,
        "unit": "ml"
      },
      {
        "name": "전분",
        "amount": 1,
        "unit": "큰술",
        "note": "물 2큰술에 갠다"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "두부는 2cm 깍둑썰기, 대파는 잘게 썹니다. 전분은 물 2큰술에 미리 개어 둡니다."
      },
      {
        "text": "끓는 물에 소금 한 꼬집과 두부를 넣어 데친 뒤 건집니다. 두부가 단단해져 덜 부서져요.",
        "timer": 2
      },
      {
        "text": "팬에 식용유를 두르고 약불에서 대파 절반·마늘(생강)을 볶아 향을 냅니다.",
        "timer": 1
      },
      {
        "text": "다진 고기를 넣고 중불에서 볶다가, 불을 약하게 줄여 두반장·고춧가루를 넣고 타지 않게 볶습니다."
      },
      {
        "text": "물·간장·설탕을 넣고 끓으면 두부를 넣어 국자로 살살 밀듯이 섞으며 끓입니다.",
        "timer": 3
      },
      {
        "text": "전분물을 다시 저어 2~3번에 나눠 넣으며 원하는 농도가 되면 멈추고, 참기름과 남은 대파를 뿌립니다."
      }
    ],
    "tip": "두반장이 없으면 고추장 1큰술 + 된장 ½큰술 + 고춧가루 ½큰술로 대신할 수 있어요. 전분물은 가라앉으니 넣기 직전에 꼭 저으세요.",
    "skills": [
      "global",
      "sauce",
      "heat"
    ],
    "tags": []
  },
  {
    "id": "tomato-egg",
    "title": "토마토 달걀볶음",
    "emoji": "🍅",
    "img": "img/tomato-egg.jpg",
    "cuisine": "이색",
    "category": "중국",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "중국 가정에서 가장 흔한 반찬. 달걀을 먼저 반숙으로 볶아 빼 두는 것만 기억하면 10분 완성이에요.",
    "ingredients": [
      {
        "name": "토마토",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "달걀",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 0.3,
        "unit": "대"
      },
      {
        "name": "식용유",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "굴소스",
        "amount": 0.5,
        "unit": "큰술",
        "note": "또는 소금 약간"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "토마토는 꼭지를 떼고 8등분 웨지 모양으로 썰고, 대파는 송송 썹니다. 달걀은 소금을 조금 넣어 풉니다."
      },
      {
        "text": "팬에 식용유 2큰술을 두르고 센불로 달군 뒤 달걀물을 부어 크게 저어 몽글한 반숙일 때 그릇에 덜어 둡니다.",
        "timer": 0.5
      },
      {
        "text": "같은 팬에 기름 1큰술과 대파를 넣어 향을 내고 토마토를 넣어 즙이 나올 때까지 볶습니다.",
        "timer": 2
      },
      {
        "text": "설탕·굴소스를 넣어 간을 맞춥니다."
      },
      {
        "text": "덜어 둔 달걀을 다시 넣고 토마토 즙과 함께 10초만 섞어 불을 끕니다."
      }
    ],
    "tip": "토마토의 신맛은 설탕이 잡아 줘요. 밥 위에 그대로 올리면 훌륭한 덮밥이 됩니다.",
    "skills": [
      "egg",
      "knife",
      "seasoning"
    ],
    "tags": []
  },
  {
    "id": "wolnamssam",
    "title": "알록달록 월남쌈",
    "emoji": "🥗",
    "img": "img/wolnamssam.jpg",
    "cuisine": "이색",
    "category": "베트남",
    "time": 30,
    "level": "쉬움",
    "servings": 2,
    "desc": "불 쓸 일이 거의 없는 베트남식 쌈. 채소 채썰기만 하면 각자 싸 먹는 재미있는 한 상이 차려져요.",
    "ingredients": [
      {
        "name": "라이스페이퍼",
        "amount": 12,
        "unit": "장"
      },
      {
        "name": "새우",
        "amount": 10,
        "unit": "마리"
      },
      {
        "name": "파프리카",
        "amount": 1,
        "unit": "개",
        "note": "빨강·노랑 반씩"
      },
      {
        "name": "오이",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "당근",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "깻잎",
        "amount": 10,
        "unit": "장"
      },
      {
        "name": "게맛살",
        "amount": 6,
        "unit": "줄"
      },
      {
        "name": "파인애플",
        "amount": null,
        "unit": "",
        "note": "선택"
      },
      {
        "name": "스위트칠리소스",
        "amount": 4,
        "unit": "큰술",
        "note": "찍어 먹는 소스"
      }
    ],
    "steps": [
      {
        "text": "파프리카·오이·당근은 5cm 길이로 가늘게 채 썰고, 게맛살은 결대로 찢습니다."
      },
      {
        "text": "새우는 끓는 물에 넣어 주황빛이 될 때까지 데친 뒤 반으로 가릅니다.",
        "timer": 2
      },
      {
        "text": "채소를 색깔별로 큰 접시에 둘러 담고, 넓은 그릇에 따뜻한 물을 준비합니다."
      },
      {
        "text": "라이스페이퍼를 따뜻한 물에 2~3초만 담갔다 꺼냅니다. 아직 빳빳해도 금방 부드러워져요."
      },
      {
        "text": "깻잎을 깔고 채소·새우를 올린 뒤 양옆을 접고 앞에서부터 돌돌 맙니다. 스위트칠리소스에 찍어 먹습니다."
      }
    ],
    "tip": "라이스페이퍼를 오래 담그면 찢어지고 서로 달라붙어요. 젖은 면끼리 닿지 않게 접시에 하나씩 놓고 싸세요.",
    "skills": [
      "knife",
      "veggie",
      "seafood"
    ],
    "tags": []
  },
  {
    "id": "quesadilla",
    "title": "치킨 퀘사디아",
    "emoji": "🌮",
    "img": "img/quesadilla.jpg",
    "cuisine": "이색",
    "category": "멕시코",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "토르티야에 치즈와 닭고기를 넣어 반으로 접어 굽는 멕시코 간식. 마른 팬에 굽기만 하면 끝이에요.",
    "ingredients": [
      {
        "name": "토르티야",
        "amount": 4,
        "unit": "장",
        "note": "8인치"
      },
      {
        "name": "닭가슴살",
        "amount": 150,
        "unit": "g",
        "note": "삶거나 훈제 제품"
      },
      {
        "name": "모짜렐라 치즈",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.3,
        "unit": "개"
      },
      {
        "name": "파프리카",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "옥수수콘",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "살사소스",
        "amount": null,
        "unit": "",
        "note": "또는 케첩, 곁들임"
      }
    ],
    "steps": [
      {
        "text": "닭가슴살은 잘게 찢고 양파·파프리카는 잘게 썰어 옥수수콘과 섞습니다."
      },
      {
        "text": "토르티야 반쪽에 치즈 → 속재료 → 치즈 순서로 올리고 반으로 접습니다. 치즈가 접착제 역할을 해요."
      },
      {
        "text": "기름 없이 마른 팬을 중약불로 달구고 토르티야를 올려 아랫면이 노릇해질 때까지 굽습니다.",
        "timer": 2
      },
      {
        "text": "뒤집개로 조심히 뒤집어 반대쪽도 치즈가 녹을 때까지 굽습니다.",
        "timer": 2
      },
      {
        "text": "3등분으로 잘라 살사소스를 곁들입니다."
      }
    ],
    "tip": "남은 불고기나 볶음 재료를 넣어도 맛있어요. 속을 너무 많이 넣으면 뒤집을 때 쏟아지니 얇게!",
    "skills": [
      "heat",
      "knife"
    ],
    "tags": [
      "kids",
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "myeolchi-bokkeum",
    "title": "바삭 멸치볶음",
    "emoji": "🐟",
    "img": "img/myeolchi-bokkeum.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 4,
    "desc": "마른 팬에 먼저 볶아 비린내를 날리고 물엿으로 윤기를 낸 상비 반찬.",
    "ingredients": [
      {
        "name": "잔멸치",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "잔멸치를 체에 털어 가루를 버립니다."
      },
      {
        "text": "마른 팬에 멸치를 넣고 중약불에서 수분을 날리듯 볶아 덜어 둡니다.",
        "timer": 2
      },
      {
        "text": "팬에 식용유·다진 마늘을 넣고 약불에서 향을 냅니다.",
        "timer": 0.5
      },
      {
        "text": "멸치를 다시 넣고 진간장·설탕을 넣어 고루 볶습니다.",
        "timer": 1
      },
      {
        "text": "불을 끄고 물엿과 깨를 넣어 버무린 뒤 넓게 펼쳐 식힙니다."
      }
    ],
    "tip": "물엿은 불을 끈 뒤에! 펼쳐 식혀야 서로 뭉치지 않고 바삭해요.",
    "skills": [
      "heat",
      "sauce"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "gamja-jorim",
    "title": "간장 감자조림",
    "emoji": "🥔",
    "img": "img/gamja-jorim.jpg",
    "category": "반찬",
    "time": 25,
    "level": "쉬움",
    "servings": 4,
    "desc": "포슬한 감자를 달큰한 간장에 졸인 아이들도 좋아하는 반찬.",
    "ingredients": [
      {
        "name": "감자",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "진간장",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 1,
        "unit": "컵"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "감자는 2cm 깍둑썰기해 찬물에 담가 전분을 빼고, 양파도 같은 크기로 썹니다.",
        "timer": 5
      },
      {
        "text": "팬에 식용유를 두르고 감자를 중불에서 겉이 투명해질 때까지 볶습니다.",
        "timer": 3
      },
      {
        "text": "물·진간장·설탕·다진 마늘을 넣고 뚜껑을 덮어 끓입니다.",
        "timer": 8
      },
      {
        "text": "양파를 넣고 뚜껑을 열어 국물이 자작해질 때까지 졸입니다. 가끔 뒤적여 주세요.",
        "timer": 5
      },
      {
        "text": "불을 끄고 물엿·깨를 넣어 윤기 나게 섞습니다."
      }
    ],
    "tip": "감자를 먼저 기름에 볶으면 졸여도 부서지지 않아요.",
    "skills": [
      "knife",
      "sauce"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "kongnamul-muchim",
    "title": "콩나물무침",
    "emoji": "🌱",
    "img": "img/kongnamul-muchim.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 3,
    "desc": "소금과 참기름만으로 고소하게. 아삭함을 살리는 데치기 시간이 핵심.",
    "ingredients": [
      {
        "name": "콩나물",
        "amount": 300,
        "unit": "g"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "대파",
        "amount": 0.2,
        "unit": "대"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "고춧가루",
        "amount": null,
        "unit": "",
        "note": "선택, 0.5큰술"
      }
    ],
    "steps": [
      {
        "text": "콩나물은 껍질을 골라내고 헹굽니다."
      },
      {
        "text": "냄비에 물 1컵과 소금 약간, 콩나물을 넣고 뚜껑을 덮어 데칩니다. 중간에 뚜껑을 열지 마세요.",
        "timer": 5
      },
      {
        "text": "건져서 넓게 펼쳐 식힙니다. 찬물에 헹구면 맛이 빠져요."
      },
      {
        "text": "다진 마늘·대파·소금·참기름·깨를 넣고 살살 무칩니다."
      }
    ],
    "tip": "빨간 무침은 고춧가루만 더하면 끝. 맛보고 소금은 한 꼬집씩.",
    "skills": [
      "veggie",
      "seasoning"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "musaengchae",
    "title": "새콤달콤 무생채",
    "emoji": "🥕",
    "img": "img/musaengchae.jpg",
    "category": "반찬",
    "time": 20,
    "level": "쉬움",
    "servings": 4,
    "desc": "무를 채 썰어 고춧가루 물을 먼저 들이고 새콤달콤하게 무친 반찬.",
    "ingredients": [
      {
        "name": "무",
        "amount": 400,
        "unit": "g"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "식초",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "멸치액젓",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "대파",
        "amount": 0.2,
        "unit": "대"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "무는 0.3cm 두께로 가늘게 채 썹니다."
      },
      {
        "text": "고춧가루를 먼저 넣고 버무려 무에 빨간 물을 들입니다.",
        "timer": 3
      },
      {
        "text": "설탕·식초·멸치액젓·소금·다진 마늘을 넣어 무칩니다."
      },
      {
        "text": "대파·깨를 넣고 섞습니다. 바로 먹거나 냉장고에 30분 두면 맛이 뱁니다."
      }
    ],
    "tip": "고춧가루를 먼저 넣어야 색이 곱고, 물이 덜 생겨요.",
    "skills": [
      "knife",
      "seasoning"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "oi-muchim",
    "title": "아삭 오이무침",
    "emoji": "🥒",
    "img": "img/oi-muchim.jpg",
    "category": "반찬",
    "time": 20,
    "level": "쉬움",
    "servings": 3,
    "desc": "소금에 살짝 절여 물기를 짜고 무치면 하루가 지나도 아삭해요.",
    "ingredients": [
      {
        "name": "오이",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "큰술",
        "note": "절임용"
      },
      {
        "name": "양파",
        "amount": 0.3,
        "unit": "개"
      },
      {
        "name": "고춧가루",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "식초",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "오이는 굵은소금으로 문질러 씻고 0.5cm 두께로 동그랗게 썹니다."
      },
      {
        "text": "소금을 뿌려 버무리고 절입니다.",
        "timer": 10
      },
      {
        "text": "절인 오이를 헹구지 말고 손으로 물기를 꼭 짭니다. 양파는 채 썹니다."
      },
      {
        "text": "모든 양념을 넣고 가볍게 무칩니다."
      }
    ],
    "tip": "절여서 물기를 짜는 과정이 아삭함의 비결이에요.",
    "skills": [
      "knife",
      "seasoning"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "jinmichae",
    "title": "부드러운 진미채볶음",
    "emoji": "🦑",
    "img": "img/jinmichae.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 4,
    "desc": "마요네즈로 먼저 버무려 딱딱해지지 않는 진미채 고추장볶음.",
    "ingredients": [
      {
        "name": "진미채",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "마요네즈",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "고추장",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "진미채를 가위로 먹기 좋게 자르고 물에 살짝 헹궈 물기를 짭니다."
      },
      {
        "text": "마요네즈를 넣고 조물조물 버무려 둡니다."
      },
      {
        "text": "팬에 식용유·고추장·설탕·진간장·다진 마늘·물을 넣고 약불에서 바글바글 끓입니다.",
        "timer": 1
      },
      {
        "text": "불을 끄고 진미채를 넣어 양념을 고루 묻힙니다. 진미채는 불 위에서 볶지 않아요."
      },
      {
        "text": "물엿·깨를 넣어 마무리합니다."
      }
    ],
    "tip": "양념만 끓이고 불을 끈 뒤 버무려야 질기지 않아요.",
    "skills": [
      "sauce",
      "heat"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "mechurial-jangjorim",
    "title": "메추리알 장조림",
    "emoji": "🥚",
    "img": "img/mechurial-jangjorim.jpg",
    "category": "반찬",
    "time": 30,
    "level": "쉬움",
    "servings": 4,
    "desc": "깐 메추리알과 통마늘을 간장에 졸인 도시락 단골 반찬.",
    "ingredients": [
      {
        "name": "깐 메추리알",
        "amount": 300,
        "unit": "g"
      },
      {
        "name": "마늘",
        "amount": 5,
        "unit": "쪽"
      },
      {
        "name": "진간장",
        "amount": 5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 1.5,
        "unit": "컵"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "꽈리고추",
        "amount": null,
        "unit": "",
        "note": "선택, 한 줌"
      }
    ],
    "steps": [
      {
        "text": "메추리알을 찬물에 헹궈 체에 밭칩니다."
      },
      {
        "text": "냄비에 물·진간장·설탕·마늘을 넣고 끓입니다."
      },
      {
        "text": "메추리알을 넣고 중약불에서 굴려 가며 졸입니다.",
        "timer": 15
      },
      {
        "text": "꽈리고추를 넣고 조금 더 졸입니다.",
        "timer": 3
      },
      {
        "text": "불을 끄고 물엿을 넣어 섞고 국물째 식혀 보관합니다."
      }
    ],
    "tip": "국물에 담가 두면 간이 고루 배고 냉장 일주일 정도 먹을 수 있어요.",
    "skills": [
      "sauce",
      "egg"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "hobak-bokkeum",
    "title": "새우젓 애호박볶음",
    "emoji": "🥒",
    "img": "img/hobak-bokkeum.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 3,
    "desc": "새우젓으로 간해 색은 맑고 맛은 깊은 10분 반찬.",
    "ingredients": [
      {
        "name": "애호박",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 0.3,
        "unit": "개"
      },
      {
        "name": "새우젓",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "애호박은 반달 모양으로 0.5cm 두께로 썰고, 양파는 채 썹니다."
      },
      {
        "text": "팬에 식용유·다진 마늘을 넣고 중불에서 향을 낸 뒤 애호박·양파를 볶습니다.",
        "timer": 2
      },
      {
        "text": "다진 새우젓을 넣고 애호박이 투명해질 때까지 볶습니다.",
        "timer": 2
      },
      {
        "text": "불을 끄고 참기름·깨를 뿌립니다."
      }
    ],
    "tip": "너무 오래 볶으면 물러져요. 살짝 투명해지면 바로 불을 끄세요.",
    "skills": [
      "knife",
      "seasoning"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "dubu-jorim",
    "title": "매콤 두부조림",
    "emoji": "🧈",
    "img": "img/dubu-jorim.jpg",
    "category": "반찬",
    "time": 25,
    "level": "쉬움",
    "servings": 3,
    "desc": "노릇하게 부친 두부에 양념장을 끼얹어 졸인 밥도둑 반찬.",
    "ingredients": [
      {
        "name": "두부",
        "amount": 1,
        "unit": "모"
      },
      {
        "name": "진간장",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물",
        "amount": 0.5,
        "unit": "컵"
      },
      {
        "name": "대파",
        "amount": 0.3,
        "unit": "대"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "두부는 1cm 두께로 썰어 키친타월로 물기를 닦고 소금을 살짝 뿌립니다."
      },
      {
        "text": "팬에 식용유를 두르고 중불에서 앞뒤로 노릇하게 부칩니다.",
        "timer": 4
      },
      {
        "text": "진간장·고춧가루·설탕·다진 마늘·물·대파를 섞어 양념장을 만듭니다."
      },
      {
        "text": "두부 위에 양념장을 끼얹고 국물을 숟가락으로 계속 끼얹으며 졸입니다.",
        "timer": 5
      },
      {
        "text": "참기름을 둘러 마무리합니다."
      }
    ],
    "tip": "아이용은 고춧가루를 빼고 설탕을 조금 더하면 간장 두부조림이 돼요.",
    "skills": [
      "heat",
      "sauce"
    ],
    "tags": []
  },
  {
    "cuisine": "한식",
    "id": "chamchi-jumeokbap",
    "title": "참치마요 주먹밥",
    "emoji": "🍙",
    "img": "img/chamchi-jumeokbap.jpg",
    "category": "밥·면",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "아이와 함께 굴려 만드는 한입 주먹밥.",
    "ingredients": [
      {
        "name": "밥",
        "amount": 2,
        "unit": "공기"
      },
      {
        "name": "참치캔",
        "amount": 1,
        "unit": "개",
        "note": "150g, 기름 뺀 것"
      },
      {
        "name": "마요네즈",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "김가루",
        "amount": 1,
        "unit": "줌"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "참치는 체에 밭쳐 기름을 꼭 짜고 마요네즈와 섞습니다."
      },
      {
        "text": "따뜻한 밥에 참기름·소금·깨를 넣어 섞습니다."
      },
      {
        "text": "손에 물을 살짝 묻히고 밥을 펼쳐 참치마요를 넣고 동그랗게 뭉칩니다."
      },
      {
        "text": "김가루에 굴려 완성합니다."
      }
    ],
    "tip": "아이 손에 위생장갑을 끼워 주면 직접 굴리며 재밌게 만들 수 있어요.",
    "skills": [
      "rice"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "kkoma-gimbap",
    "title": "꼬마김밥",
    "emoji": "🍱",
    "img": "img/kkoma-gimbap.jpg",
    "category": "밥·면",
    "time": 30,
    "level": "쉬움",
    "servings": 2,
    "desc": "김 한 장을 4등분해 작게 마는 첫 김밥. 쉽고 귀여워요.",
    "ingredients": [
      {
        "name": "밥",
        "amount": 2,
        "unit": "공기"
      },
      {
        "name": "김밥김",
        "amount": 3,
        "unit": "장",
        "note": "4등분"
      },
      {
        "name": "단무지",
        "amount": 6,
        "unit": "줄",
        "note": "반으로 가르기"
      },
      {
        "name": "당근",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "햄",
        "amount": 100,
        "unit": "g",
        "note": "김밥용"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "밥에 참기름·소금·깨를 넣어 섞습니다."
      },
      {
        "text": "당근은 채 썰어 기름에 소금 한 꼬집 넣고 볶고, 햄은 길게 썰어 굽습니다.",
        "timer": 2
      },
      {
        "text": "김을 4등분해 거친 면이 위로 오게 놓고 밥을 얇게 펼칩니다. 끝 1cm 는 비워 둡니다."
      },
      {
        "text": "단무지·당근·햄을 올리고 손으로 돌돌 맙니다."
      },
      {
        "text": "겉에 참기름을 바르고 깨를 뿌립니다."
      }
    ],
    "tip": "작아서 김발이 없어도 손으로 쉽게 말려요. 겨자 대신 케첩을 찍어 줘도 좋아요.",
    "skills": [
      "rice",
      "knife"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "sausage-yachae",
    "title": "소시지 야채볶음",
    "emoji": "🌭",
    "img": "img/sausage-yachae.jpg",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 3,
    "desc": "케첩 양념으로 달콤하게. 반찬도 되고 야식 안주도 되는 메뉴.",
    "ingredients": [
      {
        "name": "비엔나소시지",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "파프리카",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "케첩",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "소시지에 칼집을 2~3개 넣고, 양파·파프리카는 한입 크기로 썹니다."
      },
      {
        "text": "소시지를 끓는 물에 데쳐 첨가물과 기름을 빼 줍니다.",
        "timer": 0.5
      },
      {
        "text": "팬에 식용유를 두르고 중불에서 양파·파프리카를 볶습니다.",
        "timer": 1
      },
      {
        "text": "소시지를 넣고 케첩·진간장·설탕을 넣어 볶습니다.",
        "timer": 1
      },
      {
        "text": "불을 끄고 물엿을 넣어 섞습니다."
      }
    ],
    "tip": "칼집을 넣으면 양념이 잘 배고 문어 모양처럼 벌어져 아이들이 좋아해요.",
    "skills": [
      "knife",
      "sauce"
    ],
    "tags": [
      "kids",
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "gamja-cheese-jeon",
    "title": "감자채 치즈전",
    "emoji": "🧀",
    "img": "img/gamja-cheese-jeon.jpg",
    "category": "간식·전",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "채 썬 감자에 치즈를 올려 바삭하게 부친 간식.",
    "ingredients": [
      {
        "name": "감자",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "모짜렐라 치즈",
        "amount": 50,
        "unit": "g"
      },
      {
        "name": "부침가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "식용유",
        "amount": 3,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "감자는 가늘게 채 썰어 물에 헹구지 말고 부침가루·소금과 버무립니다."
      },
      {
        "text": "팬에 식용유를 넉넉히 두르고 감자채를 얇고 동그랗게 펼칩니다."
      },
      {
        "text": "중약불에서 아랫면이 노릇해질 때까지 굽습니다.",
        "timer": 4
      },
      {
        "text": "뒤집어 치즈를 올리고 뚜껑을 덮어 치즈를 녹입니다.",
        "timer": 3
      }
    ],
    "tip": "감자 전분이 접착제 역할을 하니 채 썬 뒤 물에 씻지 마세요.",
    "skills": [
      "knife",
      "heat"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "dakbong-gui",
    "title": "에어프라이어 간장 닭봉",
    "emoji": "🍗",
    "img": "img/dakbong-gui.jpg",
    "category": "메인",
    "time": 45,
    "level": "쉬움",
    "servings": 3,
    "desc": "기름 없이 에어프라이어에 굽고 단짠 간장 양념을 바른 닭봉.",
    "ingredients": [
      {
        "name": "닭봉",
        "amount": 600,
        "unit": "g"
      },
      {
        "name": "우유",
        "amount": 1,
        "unit": "컵",
        "note": "잡내 제거"
      },
      {
        "name": "진간장",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "맛술",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "물엿",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "닭봉을 우유에 담가 잡내를 뺍니다.",
        "timer": 15
      },
      {
        "text": "헹궈서 물기를 닦고 칼집을 2개씩 넣은 뒤 후추를 뿌립니다."
      },
      {
        "text": "에어프라이어 180℃ 에서 굽습니다.",
        "timer": 15
      },
      {
        "text": "뒤집어서 더 굽습니다.",
        "timer": 10
      },
      {
        "text": "그동안 진간장·맛술·설탕·물엿·다진 마늘을 팬에 넣고 걸쭉하게 졸입니다.",
        "timer": 2
      },
      {
        "text": "구운 닭봉에 양념을 바르고 180℃ 에서 더 구운 뒤 깨를 뿌립니다.",
        "timer": 5
      }
    ],
    "tip": "가장 두꺼운 부분을 잘라 분홍빛이 없으면 다 익은 거예요. 기종마다 화력이 달라 처음엔 확인하며 구우세요.",
    "skills": [
      "meat",
      "sauce"
    ],
    "tags": [
      "kids"
    ]
  },
  {
    "cuisine": "한식",
    "id": "kimchi-jeon",
    "title": "바삭 김치전",
    "emoji": "🥞",
    "img": "img/kimchi-jeon.jpg",
    "category": "간식·전",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "신 김치와 김칫국물만 있으면 되는 비 오는 날 야식.",
    "ingredients": [
      {
        "name": "김치",
        "amount": 200,
        "unit": "g",
        "note": "잘 익은 것"
      },
      {
        "name": "부침가루",
        "amount": 100,
        "unit": "g",
        "note": "1컵"
      },
      {
        "name": "물",
        "amount": 140,
        "unit": "ml"
      },
      {
        "name": "김칫국물",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.3,
        "unit": "큰술"
      },
      {
        "name": "양파",
        "amount": 0.3,
        "unit": "개"
      },
      {
        "name": "식용유",
        "amount": 4,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "김치와 양파를 잘게 썹니다."
      },
      {
        "text": "볼에 부침가루·물·김칫국물·설탕을 넣고 덩어리 없이 섞은 뒤 김치·양파를 넣습니다."
      },
      {
        "text": "팬에 식용유를 넉넉히 두르고 중불로 달군 뒤 반죽을 얇게 펼칩니다."
      },
      {
        "text": "가장자리가 바삭해질 때까지 굽습니다.",
        "timer": 3
      },
      {
        "text": "뒤집어서 뒤집개로 꾹 누르며 굽습니다.",
        "timer": 3
      }
    ],
    "tip": "반죽을 얇게, 기름은 넉넉히! 차가운 물로 반죽하면 더 바삭해요.",
    "skills": [
      "heat"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "golbaengi-muchim",
    "title": "골뱅이 소면무침",
    "emoji": "🐚",
    "img": "img/golbaengi-muchim.jpg",
    "category": "밥·면",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "새콤매콤한 양념에 골뱅이와 채소를 무쳐 소면을 곁들인 대표 야식.",
    "ingredients": [
      {
        "name": "골뱅이캔",
        "amount": 1,
        "unit": "개",
        "note": "400g"
      },
      {
        "name": "소면",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "오이",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 0.5,
        "unit": "대"
      },
      {
        "name": "고추장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "식초",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "깨",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "골뱅이는 체에 밭쳐 국물을 빼고 큰 것은 반으로 자릅니다. 국물 2큰술은 양념에 씁니다."
      },
      {
        "text": "오이·양파는 채 썰고 대파는 길게 채 썹니다. 양파는 찬물에 담가 매운맛을 뺍니다."
      },
      {
        "text": "고추장·고춧가루·식초·설탕·다진 마늘·진간장·골뱅이 국물을 섞어 양념장을 만듭니다."
      },
      {
        "text": "소면을 삶아 찬물에 비벼 헹구고 물기를 뺍니다.",
        "timer": 4
      },
      {
        "text": "골뱅이·채소에 양념장을 넣어 무치고 참기름·깨를 뿌린 뒤 소면을 곁들입니다."
      }
    ],
    "tip": "양념은 먹기 직전에 무쳐야 채소에서 물이 덜 나와요.",
    "skills": [
      "noodle",
      "sauce"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "rabokki",
    "title": "라볶이",
    "emoji": "🍜",
    "img": "img/rabokki.jpg",
    "category": "간식·전",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "떡볶이에 라면사리를 더한 분식집 야식.",
    "ingredients": [
      {
        "name": "떡볶이떡",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "라면사리",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "어묵",
        "amount": 2,
        "unit": "장"
      },
      {
        "name": "대파",
        "amount": 0.5,
        "unit": "대"
      },
      {
        "name": "물",
        "amount": 500,
        "unit": "ml"
      },
      {
        "name": "고추장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "삶은 달걀",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "떡은 물에 헹궈 두고, 어묵은 삼각형으로, 대파는 어슷 썹니다."
      },
      {
        "text": "냄비에 물·고추장·고춧가루·설탕·진간장을 풀어 끓입니다."
      },
      {
        "text": "떡·어묵을 넣고 중불에서 떡이 말랑해질 때까지 끓입니다.",
        "timer": 5
      },
      {
        "text": "라면사리를 넣고 면이 풀릴 때까지 끓입니다. 국물이 졸면 물을 조금 더합니다.",
        "timer": 3
      },
      {
        "text": "대파·삶은 달걀을 넣고 한소끔 끓입니다."
      }
    ],
    "tip": "라면은 금방 불어요. 모든 재료가 익은 뒤 마지막에 넣고 바로 드세요.",
    "skills": [
      "sauce",
      "noodle"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "budae-jjigae",
    "title": "간단 부대찌개",
    "emoji": "🍲",
    "img": "img/budae-jjigae.jpg",
    "category": "국·찌개",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "햄·소시지·김치를 담아 끓이는 한 냄비 야식. 라면사리는 필수.",
    "ingredients": [
      {
        "name": "스팸",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "비엔나소시지",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "김치",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 0.5,
        "unit": "대"
      },
      {
        "name": "두부",
        "amount": 0.5,
        "unit": "모"
      },
      {
        "name": "라면사리",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "슬라이스 치즈",
        "amount": 1,
        "unit": "장"
      },
      {
        "name": "물",
        "amount": 3,
        "unit": "컵",
        "note": "또는 육수"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "고추장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 0.3,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "스팸·두부는 납작하게, 소시지는 어슷하게, 양파는 채, 대파는 어슷 썹니다."
      },
      {
        "text": "고춧가루·고추장·진간장·다진 마늘·설탕을 섞어 양념장을 만듭니다."
      },
      {
        "text": "냄비에 김치·양파·햄·소시지·두부를 둘러 담고 가운데 양념장을 올립니다."
      },
      {
        "text": "물을 붓고 센불로 끓인 뒤 중불에서 끓입니다.",
        "timer": 8
      },
      {
        "text": "라면사리·대파를 넣고 면이 익으면 치즈를 올립니다.",
        "timer": 3
      }
    ],
    "tip": "스팸은 끓는 물을 한 번 부어 기름을 빼면 국물이 깔끔해요.",
    "skills": [
      "broth",
      "sauce"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "airfryer-chicken",
    "title": "에어프라이어 양념치킨",
    "emoji": "🍗",
    "img": "img/airfryer-chicken.jpg",
    "category": "메인",
    "time": 40,
    "level": "보통",
    "servings": 2,
    "desc": "튀기지 않고 에어프라이어로 굽는 순살 양념치킨.",
    "ingredients": [
      {
        "name": "닭다리살",
        "amount": 500,
        "unit": "g"
      },
      {
        "name": "우유",
        "amount": 1,
        "unit": "컵",
        "note": "잡내 제거"
      },
      {
        "name": "튀김가루",
        "amount": 5,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "케첩",
        "amount": 3,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "고추장",
        "amount": 1,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "물엿",
        "amount": 3,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "진간장",
        "amount": 1,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "큰술",
        "note": "양념"
      }
    ],
    "steps": [
      {
        "text": "닭다리살을 한입 크기로 잘라 우유에 담가 둡니다.",
        "timer": 15
      },
      {
        "text": "헹궈 물기를 닦고 소금·후추를 뿌린 뒤 튀김가루를 고루 묻힙니다."
      },
      {
        "text": "겉에 식용유를 붓이나 손으로 골고루 발라 에어프라이어 180℃ 에서 굽습니다.",
        "timer": 12
      },
      {
        "text": "뒤집어서 더 굽습니다.",
        "timer": 8
      },
      {
        "text": "팬에 양념 재료를 모두 넣고 약불에서 보글보글 끓입니다.",
        "timer": 2
      },
      {
        "text": "구운 닭을 넣고 양념을 빠르게 버무립니다."
      }
    ],
    "tip": "기름을 겉에 발라야 튀긴 것처럼 바삭해져요. 양념은 먹기 직전에 버무리세요.",
    "skills": [
      "meat",
      "sauce"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "cuisine": "한식",
    "id": "egg-ramyeon",
    "title": "실패 없는 계란 라면",
    "emoji": "🍜",
    "img": "img/egg-ramyeon.jpg",
    "category": "밥·면",
    "time": 10,
    "level": "쉬움",
    "servings": 1,
    "desc": "물 양과 계란 넣는 타이밍만 지키면 늘 맛있는 야식 라면.",
    "ingredients": [
      {
        "name": "라면",
        "amount": 1,
        "unit": "봉지"
      },
      {
        "name": "물",
        "amount": 550,
        "unit": "ml",
        "note": "봉지 표기 확인"
      },
      {
        "name": "달걀",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 0.2,
        "unit": "대"
      },
      {
        "name": "슬라이스 치즈",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "냄비에 물을 계량해 붓고 센불로 끓입니다. 물 양이 맛의 절반이에요."
      },
      {
        "text": "물이 끓으면 스프·건더기를 먼저 넣고 면을 넣습니다."
      },
      {
        "text": "면을 젓가락으로 들었다 놨다 하며 끓입니다.",
        "timer": 3
      },
      {
        "text": "불을 끄기 1분 전 달걀을 깨 넣고 건드리지 않습니다. 풀어 먹으려면 이때 저어 주세요.",
        "timer": 1
      },
      {
        "text": "대파를 넣고 불을 끕니다. 치즈는 그릇에 담은 뒤 올립니다."
      }
    ],
    "tip": "면을 공기에 들었다 놨다 하면 더 꼬들꼬들해져요.",
    "skills": [
      "measure",
      "noodle"
    ],
    "tags": [
      "night"
    ]
  },
  {
    "id": "sm-pot-rice-nurungji",
    "title": "1쿼트 냄비밥과 누룽지",
    "emoji": "🍚",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 65,
    "level": "쉬움",
    "servings": 6,
    "desc": "1쿼트 소스팬 · 쌀과 물 동량 · 누룽지까지 한 번에",
    "ingredients": [
      {
        "name": "쌀",
        "amount": 3,
        "unit": "컵"
      },
      {
        "name": "물",
        "amount": 3,
        "unit": "컵",
        "note": "쌀과 같은 양"
      }
    ],
    "steps": [
      {
        "text": "쌀을 씻어 물에 30분 정도 불린다.",
        "timer": 30
      },
      {
        "text": "불린 쌀을 1쿼트 소스팬에 담고 같은 양의 물을 부은 뒤 뚜껑을 덮는다."
      },
      {
        "text": "중불에 올려 바포가 울리면 중약불로 줄이고 20분 정도 둔다.",
        "timer": 20
      },
      {
        "text": "가장자리에 누룽지가 생겼는지 보고 밥을 먼저 퍼낸다."
      },
      {
        "text": "다시 뚜껑을 덮고 중약불에 10분 정도 더 두어 누룽지를 만든 뒤 뚜껑을 열어 식힌다.",
        "timer": 10
      }
    ],
    "tip": "누룽지 없이 밥만 지을 때는 중약불 20분 뒤 퍼내면 된다. 2.5컵으로 줄여도 물은 쌀과 같은 양으로 맞춘다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "1쿼트 소스팬"
      ],
      "heat": "중불 → 바포 울리면 중약불 20분 → (누룽지) 중약불 10분"
    },
    "source": {
      "title": "유튜브 참고 레시피",
      "url": "https://www.youtube.com/watch?v=68cd9cDqydM"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-kongnamul-bap",
    "title": "콩나물밥",
    "emoji": "🌱",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 30,
    "level": "쉬움",
    "servings": 3,
    "desc": "불린 쌀 위에 콩나물 듬뿍 · 약불 15분 뜸 · 쪽파 간장 양념장",
    "ingredients": [
      {
        "name": "쌀",
        "amount": null,
        "unit": "컵",
        "note": "씻어서 불린 것, 적당량"
      },
      {
        "name": "콩나물",
        "amount": null,
        "unit": "줌",
        "note": "듬뿍"
      },
      {
        "name": "물",
        "amount": null,
        "unit": "컵",
        "note": "평소 밥물 정도(출처에 분량 없음)"
      },
      {
        "name": "간장",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "물",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 쪽파",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "통깨",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "쌀을 씻어 불린 뒤 팬에 담고 물을 붓는다."
      },
      {
        "text": "쌀 위에 씻은 콩나물을 듬뿍 올리고 뚜껑을 덮는다."
      },
      {
        "text": "중불로 끓이다 바포가 울리면 약불로 줄여 15분 정도 뜸을 들인다.",
        "timer": 15
      },
      {
        "text": "간장·물·쪽파·마늘·참기름·통깨를 섞어 양념장을 만든다."
      },
      {
        "text": "밥과 콩나물을 고루 섞어 담고 양념장을 곁들인다."
      }
    ],
    "tip": "뚜껑을 중간에 열지 않아야 콩나물 비린내가 나지 않는다. MP5라면 Rice 기능을 쓴다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "10인치 쁘띠 에센셜 팬"
      ],
      "heat": "중불 → 바포 울리면 약불 15분 뜸"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=cFhXqfX_C34"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-tomato-brown-rice",
    "title": "토마토 현미 솥밥",
    "emoji": "🍅",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 45,
    "level": "보통",
    "servings": 3,
    "desc": "통토마토 하나 꽂아 짓는 현미밥 · 간 소고기 · 약불 25분 + 뜸 5분",
    "ingredients": [
      {
        "name": "현미",
        "amount": 250,
        "unit": "g",
        "note": "8시간 불린 것"
      },
      {
        "name": "물",
        "amount": 200,
        "unit": "ml"
      },
      {
        "name": "토마토",
        "amount": 2,
        "unit": "개",
        "note": "1개는 칼집, 1개는 굵게 다짐"
      },
      {
        "name": "간 소고기",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개",
        "note": "굵게 다짐"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "부추",
        "amount": 1,
        "unit": "줌",
        "note": "다짐"
      },
      {
        "name": "맛간장",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "현미는 8시간 불려 둔다(전날 준비). 토마토 1개는 꼭지 반대편에 십자 칼집을 얕게 내고, 나머지 1개는 굵게 다진다."
      },
      {
        "text": "팬에 마늘·양파·간 소고기를 넣어 섞은 뒤 다진 토마토, 현미, 물, 맛간장을 넣는다."
      },
      {
        "text": "고르게 펼치고 가운데에 칼집 낸 토마토를 꽂은 다음 다진 부추를 뿌린다."
      },
      {
        "text": "뚜껑을 덮고 중불로 끓이다 바포가 울리면 약불로 줄여 25분 정도 더 익힌다.",
        "timer": 25
      },
      {
        "text": "주걱으로 토마토를 으깨며 한 번 섞고, 다시 뚜껑을 덮어 5분 뜸을 들인다.",
        "timer": 5
      },
      {
        "text": "소금·후추로 간을 맞춘다."
      }
    ],
    "tip": "총 시간에 현미 불리는 8시간은 넣지 않았다.",
    "tags": [],
    "sm": {
      "pans": [
        "9인치 스킬렛",
        "2쿼트 소스팬"
      ],
      "heat": "중불 → 바포 울리면 약불 25분 → 섞고 뜸 5분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=G003rTj7hJg"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-steak-sotbap",
    "title": "스테이크 솥밥",
    "emoji": "🥩",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 55,
    "level": "보통",
    "servings": 2,
    "desc": "8인치 소팬 하나로 굽고 짓고 · 꽈리고추·양파 버터 · 약불 10분 + 뜸 5분",
    "ingredients": [
      {
        "name": "쌀",
        "amount": 2,
        "unit": "컵",
        "note": "30분 불린 것"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "컵"
      },
      {
        "name": "스테이크용 소고기",
        "amount": 400,
        "unit": "g",
        "note": "소금·후추 밑간"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "꽈리고추",
        "amount": 5,
        "unit": "개",
        "note": "5~6개"
      },
      {
        "name": "버터",
        "amount": 10,
        "unit": "g"
      },
      {
        "name": "요리술",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "간장",
        "amount": 4,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장, 조절"
      },
      {
        "name": "쪽파",
        "amount": null,
        "unit": "대",
        "note": "다져서 약간"
      }
    ],
    "steps": [
      {
        "text": "쌀을 씻어 30분 불린다.",
        "timer": 30
      },
      {
        "text": "소팬을 중불에 예열해 스테이크를 넣고 뚜껑을 덮어 앞뒤로 구운 뒤 꺼내 썰어 둔다."
      },
      {
        "text": "같은 팬에 양파·꽈리고추·버터를 넣고 뚜껑을 덮어 익힌 다음 살짝 볶아 꺼낸다."
      },
      {
        "text": "불린 쌀과 물 2컵을 넣고 중불에 올려 바포가 울리면 약불로 줄여 10분 익힌다.",
        "timer": 10
      },
      {
        "text": "밥 위에 양파·꽈리고추·스테이크를 올리고 양념장을 부어 뚜껑을 덮고 5분 뜸 들인다.",
        "timer": 5
      },
      {
        "text": "다진 쪽파를 뿌리고 잘 섞어 먹는다."
      }
    ],
    "tip": "소팬 뚜껑이 없으면 3쿼트 냄비나 9인치 스킬렛 뚜껑을 함께 쓸 수 있다.",
    "tags": [],
    "sm": {
      "pans": [
        "8인치 고메 스킬렛(소팬)"
      ],
      "heat": "중불 굽기 → 밥: 중불 → 바포 울리면 약불 10분 → 토핑 올려 뜸 5분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=QrNjMU3TLjs"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-one-pan-japchae",
    "title": "원팬 잡채",
    "emoji": "🍜",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 75,
    "level": "쉬움",
    "servings": 4,
    "desc": "당면 삶지 않고 · 기름에 볶지 않고 · 3쿼트 웍 한 번에 · 잔열로 시금치",
    "ingredients": [
      {
        "name": "당면",
        "amount": null,
        "unit": "g",
        "note": "적당량, 1시간 불린 것"
      },
      {
        "name": "간장",
        "amount": 3,
        "unit": "큰술",
        "note": "당면 밑간"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "당면 밑간"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "당면 밑간"
      },
      {
        "name": "양파",
        "amount": null,
        "unit": "개",
        "note": "채썰기, 적당량"
      },
      {
        "name": "파프리카",
        "amount": null,
        "unit": "개",
        "note": "여러 색, 적당량"
      },
      {
        "name": "버섯",
        "amount": null,
        "unit": "줌",
        "note": "적당량"
      },
      {
        "name": "시금치",
        "amount": null,
        "unit": "줌",
        "note": "적당량"
      },
      {
        "name": "간장",
        "amount": 3,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "참깨",
        "amount": 1,
        "unit": "큰술",
        "note": "마무리"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "마무리"
      }
    ],
    "steps": [
      {
        "text": "당면을 1시간 정도 불려 건진 뒤 간장 3·참기름 1·설탕 1큰술에 버무린다.",
        "timer": 60
      },
      {
        "text": "웍 바닥에 채썬 양파를 깔고 양념한 당면, 파프리카·버섯 등 채소를 올린다."
      },
      {
        "text": "간장 3·설탕 1·참기름 1·다진 마늘 1큰술을 섞어 위에 붓는다."
      },
      {
        "text": "뚜껑을 덮고 중불로 익히다 바포가 울리면 재빨리 뒤섞고, 시금치를 올려 뚜껑을 덮은 뒤 약불로 줄인다."
      },
      {
        "text": "바포가 다시 울리면 불을 끄고 뒤섞어 잔열로 시금치를 익힌다."
      },
      {
        "text": "참깨와 참기름을 뿌려 마무리한다."
      }
    ],
    "tip": "익힘 시간은 바포 소리로 판단한다(총 시간은 불리는 1시간 포함 대략치). 시금치는 마지막에 올려야 색이 산다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 웍"
      ],
      "heat": "중불 → 바포 울리면 섞고 시금치 올려 약불 → 다시 바포 울리면 불 끄고 잔열"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=JWfWO-olOGE"
    },
    "skills": []
  },
  {
    "id": "sm-waterless-suyuk",
    "title": "무수분 통삼겹 수육",
    "emoji": "🐷",
    "cuisine": "한식",
    "category": "메인",
    "time": 60,
    "level": "쉬움",
    "servings": 4,
    "desc": "물 한 방울 없이 · 양파·사과 수분으로 · 약불 뭉근히 50분",
    "ingredients": [
      {
        "name": "통삼겹살",
        "amount": 1000,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 3,
        "unit": "개",
        "note": "두껍게 썰기"
      },
      {
        "name": "사과",
        "amount": 2,
        "unit": "개",
        "note": "적당한 두께로 썰기"
      }
    ],
    "steps": [
      {
        "text": "냄비 바닥에 두껍게 썬 양파를 깐다."
      },
      {
        "text": "양파 위에 통삼겹살을 올리고 썬 사과로 덮은 뒤 뚜껑을 닫는다."
      },
      {
        "text": "중강불로 가열하다 바포가 울리면 약불로 줄여 전체 50분 정도 익힌다.",
        "timer": 50
      },
      {
        "text": "꺼내서 한 김 식힌 뒤 썰어 낸다."
      }
    ],
    "tip": "전기레인지는 집마다 화력이 달라 불 세기를 조절한다. 공식 영상은 웍·냄비에서 바포 후 약불 30~40분을 권하므로 고기 두께에 맞춰 조절한다.",
    "tags": [],
    "sm": {
      "pans": [
        "11인치 냄비"
      ],
      "heat": "중강불 → 바포 울리면 약불 (총 약 50분)"
    },
    "source": {
      "title": "유튜브 참고 레시피",
      "url": "https://www.youtube.com/watch?v=v-CpH1pTrNY"
    },
    "skills": []
  },
  {
    "id": "sm-quick-bulgogi",
    "title": "즉석 소불고기",
    "emoji": "🥘",
    "cuisine": "한식",
    "category": "메인",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "재우지 않는 불고기 · 고기 먼저 익히고 양념 끓여 버무리기 · 9인치 스킬렛",
    "ingredients": [
      {
        "name": "불고기용 소고기",
        "amount": 500,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "당근",
        "amount": 0.5,
        "unit": "개",
        "note": "선택"
      },
      {
        "name": "대파",
        "amount": 3,
        "unit": "대",
        "note": "3~4대, 송송"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "맛술",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "진간장",
        "amount": 4,
        "unit": "큰술"
      },
      {
        "name": "설탕",
        "amount": 3,
        "unit": "큰술",
        "note": "조절"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "참깨",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "양파와 당근을 채썰어 둔다."
      },
      {
        "text": "9인치 스킬렛을 중불로 예열해 소고기를 넣고 뚜껑을 덮는다."
      },
      {
        "text": "바포가 울리면 뒤섞어 다시 덮고, 한 번 더 울리면 뒤적여 고기가 갈색이 되면 꺼낸다."
      },
      {
        "text": "팬에 남은 기름과 찌꺼기를 키친타월로 닦아 낸다."
      },
      {
        "text": "빈 팬에 양념(마늘·맛술·간장·설탕)을 넣고 뚜껑을 덮어 중불로 끓인다."
      },
      {
        "text": "바포가 울리면 고기를 넣어 양념을 묻히고, 채소를 넣어 섞은 뒤 뚜껑을 덮어 중약불로 1~3분 익힌다.",
        "timer": 3
      },
      {
        "text": "참기름·참깨를 뿌리고 소금·후추로 간을 맞춘다."
      }
    ],
    "tip": "고기를 먼저 익혀 기름을 걷어내므로 담백하다. 채소는 숨만 살짝 죽을 정도로.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중불 → 바포 2회(고기) → 양념 중불 → 바포 → 중약불 1~3분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=XDmFbN8XcSo"
    },
    "skills": []
  },
  {
    "id": "sm-beef-jangjorim",
    "title": "무수분 소고기 장조림",
    "emoji": "🥩",
    "cuisine": "한식",
    "category": "반찬",
    "time": 55,
    "level": "보통",
    "servings": 6,
    "desc": "물 없이 양파 수분으로 · 약불 30분 + 중불 10분 · 밥도둑 밑반찬",
    "ingredients": [
      {
        "name": "소고기",
        "amount": 1000,
        "unit": "g",
        "note": "장조림용"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "마늘",
        "amount": 10,
        "unit": "개"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대"
      },
      {
        "name": "청고추",
        "amount": 1.5,
        "unit": "개"
      },
      {
        "name": "홍고추",
        "amount": 1.5,
        "unit": "개"
      },
      {
        "name": "간장",
        "amount": 6,
        "unit": "큰술"
      },
      {
        "name": "액젓",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "꿀",
        "amount": 1.5,
        "unit": "큰술"
      },
      {
        "name": "비정제 설탕",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "후추·통깨·참기름",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "3쿼트 냄비에 소고기와 양파를 넣고 뚜껑을 덮는다."
      },
      {
        "text": "중불로 가열하다 바포가 울리면 약불로 줄여 30분 익힌다.",
        "timer": 30
      },
      {
        "text": "간장·액젓·꿀·설탕을 섞은 양념장을 붓고 마늘·대파·고추를 넣어 다시 중불로 10분 조리한다.",
        "timer": 10
      },
      {
        "text": "뚜껑을 열고 약불에서 고기를 먹기 좋게 자른 뒤 수분을 날리며 간을 배게 한다."
      },
      {
        "text": "후추·통깨·참기름으로 마무리한다."
      }
    ],
    "tip": "물을 넣지 않아 고기 맛이 진하다. 식으면 결대로 찢어 보관해도 좋다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬"
      ],
      "heat": "중불 → 바포 울리면 약불 30분 → 양념 넣고 중불 10분 → 뚜껑 열고 약불 졸이기"
    },
    "source": {
      "title": "유튜브 참고 레시피",
      "url": "https://www.youtube.com/watch?v=aS9d7mM7CCU"
    },
    "skills": []
  },
  {
    "id": "sm-garlic-chicken-baeksuk",
    "title": "마늘 닭가슴살 백숙",
    "emoji": "🍗",
    "cuisine": "한식",
    "category": "메인",
    "time": 50,
    "level": "쉬움",
    "servings": 3,
    "desc": "통마늘 한 컵 · 찹쌀 넣은 초간단 보양식 · 3쿼트 중불 40분",
    "ingredients": [
      {
        "name": "닭가슴살",
        "amount": 700,
        "unit": "g"
      },
      {
        "name": "통마늘",
        "amount": 1,
        "unit": "컵"
      },
      {
        "name": "찹쌀",
        "amount": 1,
        "unit": "컵",
        "note": "불린 것"
      },
      {
        "name": "물",
        "amount": 4,
        "unit": "컵",
        "note": "4~5컵"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      },
      {
        "name": "대파",
        "amount": null,
        "unit": "대",
        "note": "다져서 약간"
      }
    ],
    "steps": [
      {
        "text": "3쿼트 냄비에 통마늘·닭가슴살·불린 찹쌀을 넣고 물 4~5컵을 붓는다."
      },
      {
        "text": "뚜껑을 덮고 중불에서 40분 익힌다.",
        "timer": 40
      },
      {
        "text": "닭가슴살을 꺼내 한 김 식힌 뒤 잘게 찢어 다시 넣는다."
      },
      {
        "text": "약불로 데우고 소금·후추로 간한 뒤 다진 파를 올린다."
      }
    ],
    "tip": "닭가슴살이라 기름기가 적고 찹쌀이 죽처럼 퍼져 아이들도 잘 먹는다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬"
      ],
      "heat": "중불 40분 → 고기 찢어 넣고 약불로 데우기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=Tk_TvRysYLg"
    },
    "skills": []
  },
  {
    "id": "sm-chadol-sukju-jjim",
    "title": "차돌박이 숙주찜",
    "emoji": "🥬",
    "cuisine": "한식",
    "category": "메인",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "차돌 기름으로 채소 익히기 · 숙주 올려 3분 뜸 · 땅콩소스 곁들임",
    "ingredients": [
      {
        "name": "차돌박이",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "숙주",
        "amount": 300,
        "unit": "g"
      },
      {
        "name": "마늘",
        "amount": 10,
        "unit": "개",
        "note": "편썰기"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대",
        "note": "반은 다지고 반은 채"
      },
      {
        "name": "당근",
        "amount": 0.5,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "홍고추",
        "amount": 0.5,
        "unit": "개",
        "note": "송송"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "간장",
        "amount": 3,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "참기름",
        "amount": 1,
        "unit": "큰술",
        "note": "양념"
      },
      {
        "name": "통깨",
        "amount": 2,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "간장",
        "amount": 2,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "땅콩버터",
        "amount": 1,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "레몬즙",
        "amount": 2,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "연겨자",
        "amount": 0.5,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "맛술",
        "amount": 1,
        "unit": "큰술",
        "note": "땅콩소스"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "땅콩소스, 선택"
      },
      {
        "name": "고춧가루",
        "amount": 1,
        "unit": "큰술",
        "note": "땅콩소스, 선택"
      }
    ],
    "steps": [
      {
        "text": "웍에 마늘·다진 대파·양파·차돌박이·당근을 넣고 뚜껑을 덮어 중불에서 바포가 울릴 때까지 익힌다."
      },
      {
        "text": "바포가 울리면 잘 섞고 숙주·채썬 대파·홍고추를 올린 뒤 간장·참기름 양념을 붓고 뒤섞는다."
      },
      {
        "text": "다시 뚜껑을 덮어 3분 정도 뜸을 들이고 불을 끈다.",
        "timer": 3
      },
      {
        "text": "통깨를 뿌리고 소금·후추로 간한 뒤 땅콩소스를 곁들인다."
      }
    ],
    "tip": "숙주는 뜸만 들여야 아삭하다. 깻잎이나 고수를 올려도 좋다.",
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "3쿼트 웍"
      ],
      "heat": "중불 → 바포 울리면 숙주·양념 넣고 뜸 3분 → 불 끄기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=5ksWBL-nzag"
    },
    "skills": []
  },
  {
    "id": "sm-beef-miyeokguk",
    "title": "쌀뜨물 소고기 미역국",
    "emoji": "🍲",
    "cuisine": "한식",
    "category": "국·찌개",
    "time": 100,
    "level": "보통",
    "servings": 6,
    "desc": "기름에 볶지 않고 쌀뜨물로 · 중약불 1시간 뭉근히 · 7쿼트 냄비",
    "ingredients": [
      {
        "name": "건미역",
        "amount": 50,
        "unit": "g"
      },
      {
        "name": "소고기",
        "amount": 430,
        "unit": "g",
        "note": "국거리"
      },
      {
        "name": "쌀뜨물",
        "amount": 3000,
        "unit": "ml",
        "note": "200ml·1.8L·1L로 나눠 넣음"
      },
      {
        "name": "참기름",
        "amount": 2,
        "unit": "큰술",
        "note": "미역·고기 밑간 1큰술씩"
      },
      {
        "name": "천일염",
        "amount": 3,
        "unit": "작은술",
        "note": "미역 2·고기 1"
      },
      {
        "name": "액젓",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "국간장",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "건미역을 미지근한 물에 20분 정도 불린다.",
        "timer": 20
      },
      {
        "text": "소고기를 끓는 물에 1분 데친 뒤 소금 1작은술·참기름 1큰술로 밑간한다.",
        "timer": 1
      },
      {
        "text": "불린 미역을 바락바락 씻어 물기를 빼고 소금 2작은술·참기름 1큰술로 밑간한다."
      },
      {
        "text": "냄비에 미역과 쌀뜨물 200ml를 넣고 뚜껑을 덮어 익히다 끓으면 섞어 가며 고루 볶는다."
      },
      {
        "text": "쌀뜨물 1.8L를 붓고 뚜껑을 덮어 강불로 끓인다."
      },
      {
        "text": "팔팔 끓으면 소고기를 넣고 액젓·국간장으로 간한 뒤 중약불로 줄여 1시간 정도 끓인다.",
        "timer": 60
      },
      {
        "text": "뚜껑을 열고 물 1L를 더 부어 뭉근히 더 끓이고, 부족한 간은 소금으로 맞춘 뒤 후추를 뿌린다."
      }
    ],
    "tip": "물을 처음부터 다 넣지 않고 두 번 이상 나눠 보충하면 국물이 더 깊어진다. 양파·마늘은 넣지 않는다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "7쿼트 냄비"
      ],
      "heat": "쌀뜨물에 미역 볶기 → 강불로 끓이기 → 고기 넣고 중약불 1시간 → 물 보충 후 뭉근히"
    },
    "source": {
      "title": "유튜브 참고 레시피",
      "url": "https://www.youtube.com/watch?v=NtnVWNhaWhg"
    },
    "skills": []
  },
  {
    "id": "sm-seafood-sundubu",
    "title": "해물 순두부찌개",
    "emoji": "🌶️",
    "cuisine": "한식",
    "category": "국·찌개",
    "time": 25,
    "level": "보통",
    "servings": 4,
    "desc": "파·마늘 고추기름부터 · 9인치 스킬렛 · 바포 세 번이면 완성",
    "ingredients": [
      {
        "name": "다진 대파",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "고춧가루",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "식용유",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "순두부",
        "amount": 600,
        "unit": "g",
        "note": "2팩"
      },
      {
        "name": "양파",
        "amount": 0.25,
        "unit": "개",
        "note": "사각썰기"
      },
      {
        "name": "애호박(주키니)",
        "amount": 0.5,
        "unit": "개",
        "note": "반달썰기"
      },
      {
        "name": "홍고추",
        "amount": 1,
        "unit": "개",
        "note": "어슷썰기"
      },
      {
        "name": "대파",
        "amount": 3,
        "unit": "대",
        "note": "송송"
      },
      {
        "name": "냉동 해물모듬",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "멸치육수 또는 채수",
        "amount": 1,
        "unit": "컵"
      },
      {
        "name": "액젓",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "달걀",
        "amount": 4,
        "unit": "개"
      }
    ],
    "steps": [
      {
        "text": "냉동 해물은 물에 가볍게 헹궈 녹인다(오래 담가 두지 않는다)."
      },
      {
        "text": "9인치 스킬렛을 중불로 예열해 다진 대파·마늘을 넣고 뚜껑을 덮는다."
      },
      {
        "text": "바포가 울리면 고춧가루와 식용유를 넣고 1~2분 뒤적여 고추기름을 낸다.",
        "timer": 2
      },
      {
        "text": "육수·액젓·소금을 넣고 해물과 송송 썬 파를 뺀 채소·순두부를 넣어 뚜껑을 덮는다."
      },
      {
        "text": "바포가 울리면 달걀과 파를 넣고 뚜껑을 덮어 중약불로 줄인다."
      },
      {
        "text": "바포가 다시 울리거나 달걀이 원하는 만큼 익으면 완성."
      }
    ],
    "tip": "출처 단계에서 해물을 넣는 시점이 빠져 있어 순두부와 함께 넣으면 된다. 총 시간은 바포 기준 대략치.",
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중불 → 바포 울리면 고추기름 1~2분 → 재료 넣고 바포 → 달걀 넣고 중약불 → 바포 울리면 완성"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=8P5_xoL1Vi8"
    },
    "skills": []
  },
  {
    "id": "sm-kimchi-fried-rice",
    "title": "김치볶음밥",
    "emoji": "🍳",
    "cuisine": "한식",
    "category": "밥·면",
    "time": 15,
    "level": "쉬움",
    "servings": 3,
    "desc": "기름 1큰술 · 뚜껑 덮어 익히고 굴소스로 마무리 · 5쿼트 웍",
    "ingredients": [
      {
        "name": "식용유",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "김치",
        "amount": 1.5,
        "unit": "컵",
        "note": "잘게 썬 것"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "밥",
        "amount": 3,
        "unit": "공기"
      },
      {
        "name": "굴소스",
        "amount": 0.5,
        "unit": "큰술"
      },
      {
        "name": "간장",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "작은술",
        "note": "필요시 약간"
      },
      {
        "name": "참기름·통깨",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "신김치일 때만"
      }
    ],
    "steps": [
      {
        "text": "5쿼트 웍에 식용유 1큰술을 두르고 잘게 썬 김치를 넣는다."
      },
      {
        "text": "채썬 양파를 올리고 밥 3공기를 얹는다."
      },
      {
        "text": "뚜껑을 덮고 중불로 익히다 바포가 울리면 굴소스·간장을 넣고 터너로 잘 섞은 뒤 불을 끈다."
      },
      {
        "text": "필요하면 소금으로 간하고 참기름·통깨를 뿌린다."
      }
    ],
    "tip": "신김치면 김치에 설탕 1큰술을 더한다. 달걀프라이를 올리면 좋다. 익힘은 바포 소리로 판단(총 시간 대략치).",
    "tags": [
      "kids",
      "night"
    ],
    "sm": {
      "pans": [
        "5쿼트 웍"
      ],
      "heat": "중불 → 바포 울리면 양념 넣고 섞은 뒤 불 끄기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=bqltkzg-RVg"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-dakgalbi",
    "title": "오일스킬렛 닭갈비",
    "emoji": "🔥",
    "cuisine": "한식",
    "category": "메인",
    "time": 40,
    "level": "보통",
    "servings": 4,
    "desc": "전기 오일스킬렛에 다 넣고 · 230℃ 바포 후 150℃ 10분 · 치즈·깻잎 마무리",
    "ingredients": [
      {
        "name": "닭고기",
        "amount": 800,
        "unit": "g"
      },
      {
        "name": "양배추",
        "amount": 500,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "고구마",
        "amount": 200,
        "unit": "g"
      },
      {
        "name": "당근",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "대파",
        "amount": 1,
        "unit": "대"
      },
      {
        "name": "고추",
        "amount": 2,
        "unit": "개"
      },
      {
        "name": "떡볶이떡",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "깻잎",
        "amount": 10,
        "unit": "개",
        "note": "10장"
      },
      {
        "name": "모차렐라 치즈",
        "amount": 100,
        "unit": "g"
      },
      {
        "name": "고춧가루",
        "amount": 5,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "설탕",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "물엿",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 생강",
        "amount": 1,
        "unit": "작은술",
        "note": "양념장"
      },
      {
        "name": "간장",
        "amount": 4,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "후춧가루·참기름",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "닭고기 물기를 닦고 양념장에 재워 둔다."
      },
      {
        "text": "양파·당근·고구마·양배추 등 채소를 적당한 크기로 썬다."
      },
      {
        "text": "오일스킬렛에 닭고기·채소·떡을 모두 넣어 섞고 230℃로 맞춘 뒤 뚜껑을 덮는다."
      },
      {
        "text": "바포가 울리면 150℃로 낮춰 10분 더 익힌다.",
        "timer": 10
      },
      {
        "text": "모차렐라 치즈를 갈아 올리고 깻잎을 넣어 완성한다."
      }
    ],
    "tip": "스킬렛째 식탁에 올리면 따뜻하게 먹을 수 있고, 남은 양념에 밥·김·참기름을 넣어 볶음밥으로 마무리한다. 재우는 시간은 출처에 없다.",
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "230℃ → 바포 울리면 150℃ 10분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=UVnjdm91ydk"
    },
    "skills": []
  },
  {
    "id": "sm-galbijjim",
    "title": "오일스킬렛 갈비찜",
    "emoji": "🍖",
    "cuisine": "한식",
    "category": "메인",
    "time": 90,
    "level": "보통",
    "servings": 4,
    "desc": "갈비를 먼저 구워 기름 빼고 · 간 양념 붓고 130℃에서 졸이기 · 명절 메뉴",
    "ingredients": [
      {
        "name": "찜용 갈비",
        "amount": null,
        "unit": "g",
        "note": "적당량"
      },
      {
        "name": "간장",
        "amount": 0.5,
        "unit": "컵"
      },
      {
        "name": "설탕",
        "amount": 0.5,
        "unit": "컵"
      },
      {
        "name": "맛술",
        "amount": 0.5,
        "unit": "컵"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개"
      },
      {
        "name": "배 또는 파인애플",
        "amount": null,
        "unit": "개",
        "note": "적당량"
      },
      {
        "name": "감자·당근·무·밤·은행",
        "amount": null,
        "unit": "줌",
        "note": "원하는 만큼"
      },
      {
        "name": "대파·깨·참기름·후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "오일스킬렛을 230℃로 예열해 갈비를 넣고 뚜껑을 덮어 바포가 울릴 때까지 익힌다."
      },
      {
        "text": "바포가 울리면 한 번 뒤집고 다시 바포가 울릴 때까지 익혀 꺼낸 뒤 기름 찌꺼기를 닦아 낸다."
      },
      {
        "text": "간장·설탕·맛술·마늘·양파·배(또는 파인애플)를 믹서에 갈아 갈비에 자작하게 붓고 뚜껑을 덮는다."
      },
      {
        "text": "Rice 2 모드로 한 번 조리하고, 끝나면(화면 65℃ 표시) 감자·당근·무·밤 등을 넣어 섞는다."
      },
      {
        "text": "뚜껑을 덮고 130℃에서 30분~1시간, 원하는 식감이 될 때까지 졸이며 남은 양념을 더한다.",
        "timer": 30
      },
      {
        "text": "대파·깨·참기름·후추로 마무리한다."
      }
    ],
    "tip": "전기 오일스킬렛(EOC) 전용 레시피. 가스레인지 냄비로 할 때의 시간은 출처에 없다.",
    "tags": [],
    "sm": {
      "pans": [
        "10인치 오일스킬렛(전기)"
      ],
      "heat": "230℃ 바포 2회(굽기) → 양념 붓고 Rice 2 → 130℃ 30분~1시간"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=bifB4dyVO9c"
    },
    "skills": []
  },
  {
    "id": "sm-cream-tteokbokki",
    "title": "새콤달콤 크림 떡볶이",
    "emoji": "🍡",
    "cuisine": "한식",
    "category": "간식",
    "time": 25,
    "level": "쉬움",
    "servings": 5,
    "desc": "생크림·파인애플 소스 · 베이컨·버섯 · 7쿼트 웍에 한 번에",
    "ingredients": [
      {
        "name": "떡볶이 떡",
        "amount": 1000,
        "unit": "g"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "베이컨",
        "amount": 170,
        "unit": "g"
      },
      {
        "name": "만가닥버섯",
        "amount": 150,
        "unit": "g"
      },
      {
        "name": "사과",
        "amount": 1,
        "unit": "개",
        "note": "채썰기"
      },
      {
        "name": "파인애플 통조림",
        "amount": 1,
        "unit": "컵"
      },
      {
        "name": "홍고추",
        "amount": 3,
        "unit": "개"
      },
      {
        "name": "청양고추",
        "amount": 3,
        "unit": "개",
        "note": "아이용이면 생략"
      },
      {
        "name": "생크림",
        "amount": 1,
        "unit": "컵",
        "note": "소스"
      },
      {
        "name": "우유",
        "amount": 0.5,
        "unit": "컵",
        "note": "소스"
      },
      {
        "name": "파인애플 통조림 주스",
        "amount": 0.5,
        "unit": "컵",
        "note": "소스"
      },
      {
        "name": "소금",
        "amount": 1,
        "unit": "작은술",
        "note": "소스"
      },
      {
        "name": "후추",
        "amount": 1,
        "unit": "작은술",
        "note": "소스"
      }
    ],
    "steps": [
      {
        "text": "양파와 사과를 채썰어 7쿼트 웍에 넣는다."
      },
      {
        "text": "베이컨·파인애플·떡·버섯과 섞어 둔 소스를 넣고 뚜껑을 덮어 중불로 익힌다."
      },
      {
        "text": "바포가 울리면 고추를 넣고 잘 섞은 뒤 필요하면 소금·후추로 간한다."
      }
    ],
    "tip": "익힘은 바포 소리로 판단(총 시간 대략치). 청양고추를 빼면 아이들 간식으로 좋다.",
    "tags": [
      "kids",
      "night"
    ],
    "sm": {
      "pans": [
        "7쿼트 웍"
      ],
      "heat": "중불 → 바포 울리면 고추 넣고 섞기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=k7_FgMFXwc4"
    },
    "skills": []
  },
  {
    "id": "sm-shrimp-gyeranjjim",
    "title": "새우 달걀찜",
    "emoji": "🥚",
    "cuisine": "한식",
    "category": "반찬",
    "time": 15,
    "level": "쉬움",
    "servings": 4,
    "desc": "멸치육수에 달걀 7개 · 약불 5분 후 새우 올리기 · 1.5쿼트 소스팬",
    "ingredients": [
      {
        "name": "달걀",
        "amount": 7,
        "unit": "개"
      },
      {
        "name": "쪽파",
        "amount": null,
        "unit": "대",
        "note": "송송, 약간"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "작은술",
        "note": "약간"
      },
      {
        "name": "멸치육수",
        "amount": 2,
        "unit": "컵"
      },
      {
        "name": "새우",
        "amount": null,
        "unit": "개",
        "note": "적당량"
      },
      {
        "name": "명란젓·날치알",
        "amount": null,
        "unit": "큰술",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "달걀 7개를 풀어 쪽파·소금·후추를 섞는다."
      },
      {
        "text": "1.5쿼트 소스팬에 멸치육수 2컵을 넣고 끓인다."
      },
      {
        "text": "육수가 끓으면 달걀물을 붓고 뚜껑을 덮어 약불에서 5분 정도 익힌다.",
        "timer": 5
      },
      {
        "text": "표면이 살짝 굳으면 새우를 올리고 뚜껑을 닫아 새우가 익으면 완성."
      }
    ],
    "tip": "명란젓이나 날치알을 올려도 좋다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "1.5쿼트 소스팬"
      ],
      "heat": "육수 끓이기 → 달걀물 붓고 약불 5분 → 새우 올려 익히기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://www.youtube.com/watch?v=9HvvU_Lb7Hw"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-oil-skillet-baked-eggs",
    "title": "오일스킬렛 무수분 구운계란",
    "emoji": "🥚",
    "cuisine": "한식",
    "category": "간식",
    "time": 725,
    "level": "쉬움",
    "servings": 10,
    "desc": "물 없이 · 계란 한 판 · 자기 전 세팅",
    "ingredients": [
      {
        "name": "계란(특란)",
        "amount": 30,
        "unit": "개",
        "note": "한 판, 최대 약 40개까지 들어감"
      }
    ],
    "steps": [
      {
        "text": "계란을 흐르는 물에 가볍게 헹군 뒤 물기를 닦지 않고 오일스킬렛에 그대로 담는다. 물은 따로 넣지 않는다."
      },
      {
        "text": "뚜껑을 덮고 온도조절기를 꽂아 110°C, 12시간으로 설정한다. 중간에 바포 소리가 나도 그대로 둔다.",
        "timer": 720
      },
      {
        "text": "시간이 끝나 자동으로 꺼지면 잔열이 있을 때 꺼내 껍질을 깐다."
      }
    ],
    "tip": "110°C 12시간은 색이 옅고 촉촉한 편. 색을 더 진하게 내려면 160°C 6시간으로 설정. 계란이 깨지지 않아 종이 호일 없이 써도 세척이 간단함.",
    "tags": [
      "구운계란",
      "오일스킬렛",
      "무수분",
      "저온조리",
      "간식"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "오일스킬렛 110°C 12시간 (색을 진하게: 160°C 6시간)"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/cyj2893/223312315234"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-oil-skillet-goguma",
    "title": "오일스킬렛 군고구마",
    "emoji": "🍠",
    "cuisine": "한식",
    "category": "간식",
    "time": 60,
    "level": "쉬움",
    "servings": 4,
    "desc": "겉 쫀득 속 촉촉 · 230°C 두 번 굽기",
    "ingredients": [
      {
        "name": "고구마(세척)",
        "amount": null,
        "unit": "",
        "note": "적당량, 개당 80~110g 크기"
      },
      {
        "name": "종이호일",
        "amount": null,
        "unit": "",
        "note": "바닥에 깔 만큼"
      }
    ],
    "steps": [
      {
        "text": "고구마 양 끝을 0.5~1cm씩 잘라 질긴 섬유질을 없앤다."
      },
      {
        "text": "오일스킬렛에 종이호일을 깔고 고구마를 올린다."
      },
      {
        "text": "뚜껑을 덮고 230°C로 20분 굽는다.",
        "timer": 20
      },
      {
        "text": "뚜껑 안쪽에 맺힌 물기를 닦아 낸다(생략 가능, 물기가 많으면 찐고구마처럼 됨)."
      },
      {
        "text": "고구마를 한 번 뒤집고 뚜껑을 덮어 230°C로 30분 더 굽는다.",
        "timer": 30
      },
      {
        "text": "원하면 뚜껑을 덮은 채 5분 뜸을 들인다.",
        "timer": 5
      }
    ],
    "tip": "같은 방법으로 군밤도 가능: 칼집 낸 밤을 찬물에 20~30분 불린 뒤 물기를 꼭 닦고 230°C 20분 → 뒤적여 230°C 20분.",
    "tags": [
      "군고구마",
      "오일스킬렛",
      "겨울간식"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "오일스킬렛 230°C 20분 → 뒤집어 230°C 30분 → (선택) 뜸 5분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/canleaf/224495481926"
    },
    "skills": []
  },
  {
    "id": "sm-homemade-yogurt",
    "title": "1.5쿼트 홈메이드 요거트",
    "emoji": "🥛",
    "cuisine": "양식",
    "category": "디저트",
    "time": 455,
    "level": "쉬움",
    "servings": 4,
    "desc": "우유 1L · 65°C 발효 · 그릭요거트 응용",
    "ingredients": [
      {
        "name": "우유(일반 흰 우유)",
        "amount": 1,
        "unit": "L",
        "note": "무지방·저지방은 발효가 안 됨"
      },
      {
        "name": "플레인 발효유(마시는 요구르트)",
        "amount": 1,
        "unit": "병",
        "note": ""
      }
    ],
    "steps": [
      {
        "text": "1.5쿼트 냄비에 우유와 발효유를 잘 섞고, 냄비째 오일스킬렛 안에 넣는다."
      },
      {
        "text": "재료가 냉장고에서 막 꺼낸 상태라면 뚜껑을 닫고 상온에 1시간 두어 찬 기운을 뺀다.",
        "timer": 60
      },
      {
        "text": "오일스킬렛을 65°C, 1시간 30분으로 설정한다.",
        "timer": 90
      },
      {
        "text": "타이머가 끝나면 뚜껑을 열지 말고 그대로 5~6시간 두어 굳힌다.",
        "timer": 300
      },
      {
        "text": "완성되면 용기에 옮겨 냉장 보관한다. 그릭요거트는 면보나 유청분리기에 담아 냉장고에서 하루~이틀 유청을 뺀다."
      }
    ],
    "tip": "그릭요거트용은 유청이 빠지며 양이 줄어 우유 2L + 발효유 2병이 넉넉함. MP5로 할 때는 내솥에 담아 우유 1L 기준 65°C 1시간 30분, 2L 기준 65°C 2시간 30분.",
    "tags": [
      "요거트",
      "그릭요거트",
      "오일스킬렛",
      "발효"
    ],
    "sm": {
      "pans": [
        "1.5쿼트 소스팬",
        "오일스킬렛(전기)"
      ],
      "heat": "오일스킬렛 65°C 1시간 30분 → 전원 꺼진 채 뚜껑 닫고 5~6시간"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/jjejjelog/224494740312"
    },
    "skills": []
  },
  {
    "id": "sm-andong-jjimdak",
    "title": "오일스킬렛 안동찜닭",
    "emoji": "🍗",
    "cuisine": "한식",
    "category": "메인",
    "time": 50,
    "level": "보통",
    "servings": 4,
    "desc": "한 번에 넣고 뚜껑 · 230°C → 130°C 20분",
    "ingredients": [
      {
        "name": "찜닭용 닭",
        "amount": 1,
        "unit": "kg",
        "note": ""
      },
      {
        "name": "감자",
        "amount": 400,
        "unit": "g",
        "note": ""
      },
      {
        "name": "양파",
        "amount": 200,
        "unit": "g",
        "note": ""
      },
      {
        "name": "당근",
        "amount": 100,
        "unit": "g",
        "note": ""
      },
      {
        "name": "다시마",
        "amount": 2,
        "unit": "조각",
        "note": ""
      },
      {
        "name": "물",
        "amount": 300,
        "unit": "ml",
        "note": ""
      },
      {
        "name": "대파",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "당면",
        "amount": null,
        "unit": "",
        "note": "적당량, 찬물에 2시간 불림"
      },
      {
        "name": "떡볶이 떡",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "참기름",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "간장",
        "amount": 170,
        "unit": "ml",
        "note": "양념장"
      },
      {
        "name": "설탕",
        "amount": 3,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "물엿",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "미림",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "다진 마늘",
        "amount": 2,
        "unit": "큰술",
        "note": "양념장"
      },
      {
        "name": "생강",
        "amount": null,
        "unit": "",
        "note": "약간, 생강가루로 대체 가능"
      },
      {
        "name": "후춧가루",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "청양고추·건고추",
        "amount": null,
        "unit": "",
        "note": "선택, 취향껏"
      }
    ],
    "steps": [
      {
        "text": "간장·설탕·물엿·미림·다진 마늘·생강·후춧가루를 섞어 양념장을 만든다."
      },
      {
        "text": "닭을 흐르는 물에 씻고, 감자·양파·당근을 손질해 다시마·물과 함께 양념장에 버무린다."
      },
      {
        "text": "모두 오일스킬렛에 담고 뚜껑을 덮어 230°C로 설정한다."
      },
      {
        "text": "바포가 울리면 130°C로 낮춰 총 20분 익힌다. 먼저 10분.",
        "timer": 10
      },
      {
        "text": "남은 10분이 되면 대파, 떡, 불린 당면을 넣고 마저 10분 익힌다.",
        "timer": 10
      },
      {
        "text": "타이머가 끝나면 참기름을 살짝 둘러 낸다."
      }
    ],
    "tip": "당면은 찬물에 2시간 미리 불려 두기. 재료가 오일스킬렛 높이에 가득 차면 끓을 때 넘칠 듯하니 양을 조절.",
    "tags": [
      "찜닭",
      "오일스킬렛",
      "원팬",
      "닭요리"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "230°C → 바포 울리면 130°C 20분 (10분 남았을 때 사리 투입)"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/glowup_24/223465698720"
    },
    "skills": []
  },
  {
    "id": "sm-tomato-jjimdak",
    "title": "9인치 토마토 찜닭",
    "emoji": "🍅",
    "cuisine": "이색",
    "category": "메인",
    "time": 50,
    "level": "보통",
    "servings": 2,
    "desc": "닭다리살 · 토마토소스 · 아이와 함께",
    "ingredients": [
      {
        "name": "닭다리살",
        "amount": 350,
        "unit": "g",
        "note": "볶음탕용 닭·닭북채로 대체 가능"
      },
      {
        "name": "당근",
        "amount": 1,
        "unit": "개",
        "note": "작은 것"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": ""
      },
      {
        "name": "감자",
        "amount": 2,
        "unit": "개",
        "note": ""
      },
      {
        "name": "방울토마토",
        "amount": null,
        "unit": "",
        "note": "한 줌"
      },
      {
        "name": "토마토소스",
        "amount": 300,
        "unit": "g",
        "note": ""
      },
      {
        "name": "물",
        "amount": 50,
        "unit": "ml",
        "note": "소스 농도에 따라 50~150ml"
      },
      {
        "name": "고추장",
        "amount": 1,
        "unit": "큰술",
        "note": "1~2큰술"
      },
      {
        "name": "올리브유",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "가루 육수",
        "amount": null,
        "unit": "",
        "note": "선택, 간이 부족할 때"
      },
      {
        "name": "월계수잎",
        "amount": null,
        "unit": "",
        "note": "선택"
      },
      {
        "name": "버터",
        "amount": 1,
        "unit": "덩이",
        "note": "선택"
      },
      {
        "name": "파슬리가루",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "채소와 재료를 모두 손질한다. 닭다리살에는 소금·후추를 뿌려 둔다."
      },
      {
        "text": "예열한 9인치 스킬렛에 올리브유를 살짝 두르고 중불에서 닭다리살 앞뒤를 노릇하게 구운 뒤 덜어 둔다."
      },
      {
        "text": "남은 기름에 채소를 모두 넣고 중불에서 기름을 입히듯 살짝 볶는다."
      },
      {
        "text": "구운 닭을 한입 크기로 썰어 다시 넣고 토마토소스·물·고추장(있으면 월계수잎)을 넣는다."
      },
      {
        "text": "뚜껑을 덮고 중불에서 바포가 울릴 때까지 둔다. 이때 버터를 한 덩이 넣으면 풍미가 좋아진다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 25~30분 뭉근하게 끓인다.",
        "timer": 25
      },
      {
        "text": "그릇에 담고 파슬리가루를 뿌린다."
      }
    ],
    "tip": "매운 걸 못 먹는 아이용은 고추장 대신 파프리카 가루 1작은술~1큰술. 남은 소스에 계란을 깨 넣고 뚜껑 덮어 약불에 익히면 샥슈카로 활용.",
    "tags": [
      "찜닭",
      "토마토",
      "유아식",
      "9인치"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중불에서 굽고 볶기 → 뚜껑 덮고 중불, 바포 울리면 약불 25~30분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/a_moke/224331607196"
    },
    "skills": []
  },
  {
    "id": "sm-oil-skillet-curry",
    "title": "오일스킬렛 채소 목살 카레",
    "emoji": "🍛",
    "cuisine": "이색",
    "category": "메인",
    "time": 40,
    "level": "쉬움",
    "servings": 4,
    "desc": "예열 없이 한 번에 · 냉장고 채소 정리",
    "ingredients": [
      {
        "name": "돼지 목살",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "양배추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "감자",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "양파",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "당근",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "컵",
        "note": "수분 많은 채소가 적을 때"
      },
      {
        "name": "카레 가루",
        "amount": 1,
        "unit": "봉지",
        "note": ""
      }
    ],
    "steps": [
      {
        "text": "채소와 고기를 먹기 좋게 썬다. 감자는 물에 담갔다 헹궈 전분기를 뺀다."
      },
      {
        "text": "예열하지 않은 오일스킬렛 바닥에 양배추를 깔고 감자·양파·당근, 고기를 올린 뒤 물 2컵을 붓는다."
      },
      {
        "text": "뚜껑을 덮고 230°C로 설정한다."
      },
      {
        "text": "바포가 울리면 120°C로 낮춰 15~20분 익힌다.",
        "timer": 15
      },
      {
        "text": "카레 가루를 넣고 덩어리 없이 저어 마무리한다."
      }
    ],
    "tip": "미리 만들어 두었다가 먹기 전 80°C로 10분 데우면 방금 한 것처럼 부드러움. 레시피에 따라 토마토를 넣어도 좋음.",
    "tags": [
      "카레",
      "오일스킬렛",
      "원팬",
      "냉장고정리"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "230°C → 바포 울리면 120°C 15~20분 → 카레 가루 넣고 저어 마무리"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/llbeebee/223984194010"
    },
    "skills": []
  },
  {
    "id": "sm-oil-skillet-pizza",
    "title": "오일스킬렛 냉털 피자",
    "emoji": "🍕",
    "cuisine": "양식",
    "category": "간식",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "시판 도우 · 5분 예열 10분 굽기",
    "ingredients": [
      {
        "name": "피자 도우(10인치)",
        "amount": 1,
        "unit": "장",
        "note": "또띠아로 대체 가능"
      },
      {
        "name": "피자 소스",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "피자 치즈",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "베이컨",
        "amount": null,
        "unit": "",
        "note": "적당량, 미리 볶기"
      },
      {
        "name": "옥수수콘·올리브·양파 등 토핑",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "종이호일",
        "amount": null,
        "unit": "",
        "note": "도우 크기만큼"
      }
    ],
    "steps": [
      {
        "text": "베이컨처럼 익혀야 하는 토핑은 미리 볶아 둔다."
      },
      {
        "text": "종이호일 위에 도우를 놓고 소스를 바른 뒤 토핑과 치즈를 올린다."
      },
      {
        "text": "오일스킬렛을 230°C로 5분 예열한다.",
        "timer": 5
      },
      {
        "text": "종이호일째 피자를 넣고 뚜껑을 덮어 230°C로 10분 굽는다.",
        "timer": 10
      }
    ],
    "tip": "오일스킬렛은 아래에서만 열이 올라와 바닥은 바삭하지만 윗면 치즈는 노릇해지지 않음. 토핑은 너무 높이 쌓지 말고 익힌 재료 위주로.",
    "tags": [
      "피자",
      "오일스킬렛",
      "간식",
      "냉장고정리"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "오일스킬렛 230°C 5분 예열 → 230°C 10분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/hodoonglife/223322909151"
    },
    "skills": []
  },
  {
    "id": "sm-oil-skillet-mackerel",
    "title": "오일스킬렛 고등어구이",
    "emoji": "🐟",
    "cuisine": "한식",
    "category": "메인",
    "time": 30,
    "level": "쉬움",
    "servings": 2,
    "desc": "불 조절 없이 · 냉장/냉동 시간표",
    "ingredients": [
      {
        "name": "고등어",
        "amount": null,
        "unit": "",
        "note": "적당량, 냉장은 물기 제거"
      }
    ],
    "steps": [
      {
        "text": "냉장 고등어는 키친타월로 물기를 닦는다."
      },
      {
        "text": "냉장 고등어: 오일스킬렛을 230°C로 예열한 뒤 고등어를 올려 10~15분 굽는다.",
        "timer": 10
      },
      {
        "text": "뒤집어서 10~15분 더 굽는다.",
        "timer": 10
      },
      {
        "text": "냉동 고등어는 예열 없이 230°C로 올려 15분 굽고, 뒤집어 15분 더 굽는다."
      }
    ],
    "tip": "너무 일찍 뒤집으면 껍질이 붙어 벗겨지기 쉬우니 시간을 지켜 뒤집기. 다 구운 뒤 물만 부어 두면 세척이 쉬움.",
    "tags": [
      "고등어",
      "생선구이",
      "오일스킬렛"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "냉장: 230°C 예열 → 10~15분, 뒤집어 10~15분 / 냉동: 예열 없이 230°C 15분 + 15분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/babynunu/224450129964"
    },
    "skills": []
  },
  {
    "id": "sm-danhobak-veggie-jjim",
    "title": "단호박 채소찜 & 마늘 들기름장",
    "emoji": "🎃",
    "cuisine": "한식",
    "category": "채소",
    "time": 20,
    "level": "쉬움",
    "servings": 2,
    "desc": "물 2~3큰술 · 바포 후 3분 · 찍먹 소스",
    "ingredients": [
      {
        "name": "단호박",
        "amount": null,
        "unit": "",
        "note": "적당량, 얇게 썰기"
      },
      {
        "name": "고구마",
        "amount": null,
        "unit": "",
        "note": "선택, 얇게 썰기"
      },
      {
        "name": "가지·애호박·양배추·청경채·당근·버섯·브로콜리",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "큰술",
        "note": "2~3큰술"
      },
      {
        "name": "다진 마늘",
        "amount": 0.5,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "맛간장",
        "amount": 1,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "들기름",
        "amount": 1,
        "unit": "큰술",
        "note": "소스"
      }
    ],
    "steps": [
      {
        "text": "단호박과 고구마는 얇게 썰고 나머지 채소도 먹기 좋게 손질한다."
      },
      {
        "text": "9인치 스킬렛에 단단한 채소를 맨 아래, 무른 채소를 위로 담고 물 2~3큰술을 넣는다."
      },
      {
        "text": "뚜껑을 덮고 중불(인덕션 9단 중 5)에서 바포가 울릴 때까지 둔다."
      },
      {
        "text": "약불(3)로 줄여 3분 더 익힌다.",
        "timer": 3
      },
      {
        "text": "불을 끄고 뚜껑을 덮은 채 2~3분 뜸을 들인다.",
        "timer": 2
      },
      {
        "text": "다진 마늘·맛간장·들기름을 섞은 소스에 찍어 먹는다."
      }
    ],
    "tip": "단호박·당근은 더 익어야 하므로 얇게 썰거나 5분 먼저 익혀 두면 좋음. 3쿼트+인셋에 하면 단단한 채소까지 고르게 익음.",
    "tags": [
      "단호박",
      "채소찜",
      "무수분",
      "9인치"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중불 → 바포 울리면 약불 3분 → 불 끄고 뜸 2~3분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/two-way_street/224207965751"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-slow-tomato-juice",
    "title": "오일스킬렛 저온 토마토주스",
    "emoji": "🧃",
    "cuisine": "이색",
    "category": "간식",
    "time": 440,
    "level": "쉬움",
    "servings": 4,
    "desc": "토마토 2kg · 저온 장시간 · 갈아서 완성",
    "ingredients": [
      {
        "name": "토마토",
        "amount": 2,
        "unit": "kg",
        "note": ""
      },
      {
        "name": "물",
        "amount": 130,
        "unit": "ml",
        "note": "걸쭉하게 130ml, 주스처럼 묽게 180~200ml"
      },
      {
        "name": "꿀",
        "amount": null,
        "unit": "",
        "note": "취향껏"
      },
      {
        "name": "올리브유",
        "amount": null,
        "unit": "",
        "note": "약간, 먹을 때"
      }
    ],
    "steps": [
      {
        "text": "토마토 꼭지를 따고 깨끗이 씻어 오일스킬렛에 담고 물을 붓는다."
      },
      {
        "text": "뚜껑을 덮고 130°C로 설정해 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 70°C 7시간(또는 60°C 8시간)으로 다시 설정한다.",
        "timer": 420
      },
      {
        "text": "식감을 원하면 껍질을 벗기고, 믹서로 옮겨 곱게 간다. 꿀로 단맛을 맞추고 올리브유를 둘러 먹는다."
      }
    ],
    "tip": "5시간 만에 열면 덜 익으니 시간을 채우기. 오일스킬렛에서 바로 핸드블렌더로 갈면 많이 튀므로 믹서로 옮기거나 MP5를 쓰는 편이 좋음.",
    "tags": [
      "토마토",
      "토마토주스",
      "오일스킬렛",
      "저온조리"
    ],
    "sm": {
      "pans": [
        "오일스킬렛(전기)"
      ],
      "heat": "130°C → 바포 울리면 70°C 7시간 (또는 60°C 8시간)"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/two-way_street/224257042725"
    },
    "skills": []
  },
  {
    "id": "sm-mp5-tomato-curry",
    "title": "MP5 토마토 카레",
    "emoji": "🍛",
    "cuisine": "이색",
    "category": "메인",
    "time": 45,
    "level": "보통",
    "servings": 4,
    "desc": "토마토 4개 · 90°C 먼저 익히고 230°C",
    "ingredients": [
      {
        "name": "토마토",
        "amount": 4,
        "unit": "개",
        "note": ""
      },
      {
        "name": "감자",
        "amount": 2,
        "unit": "개",
        "note": ""
      },
      {
        "name": "당근",
        "amount": 1,
        "unit": "개",
        "note": ""
      },
      {
        "name": "양파",
        "amount": 2,
        "unit": "개",
        "note": ""
      },
      {
        "name": "돼지고기 다짐육",
        "amount": 300,
        "unit": "g",
        "note": "깍둑 썬 고기로 대체 가능"
      },
      {
        "name": "물",
        "amount": 100,
        "unit": "ml",
        "note": "1/2컵"
      },
      {
        "name": "올리브유",
        "amount": 2,
        "unit": "큰술",
        "note": ""
      },
      {
        "name": "카레 가루",
        "amount": 1,
        "unit": "팩",
        "note": "4인분"
      },
      {
        "name": "우유",
        "amount": 100,
        "unit": "ml",
        "note": "농도 조절"
      },
      {
        "name": "코코넛밀크",
        "amount": 30,
        "unit": "ml",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "MP5를 90°C로 설정하고 토마토를 썬다."
      },
      {
        "text": "토마토, 물, 올리브유를 넣고 뚜껑을 덮어 90°C에서 10분 둔다. 그동안 감자·당근·양파를 깍둑 썬다.",
        "timer": 10
      },
      {
        "text": "썬 채소와 다짐육을 토마토 위에 넣고 230°C로 올린다."
      },
      {
        "text": "바포가 울리면 카레 가루, 코코넛밀크, 우유를 넣고 섞는다."
      },
      {
        "text": "온도를 10~20°C 낮추고 바포가 다시 울리면 완성한다."
      }
    ],
    "tip": "토마토는 익혀 먹으면 흡수율이 높아짐. 코코넛밀크는 30ml씩 얼려 두면 쓰기 편함.",
    "tags": [
      "카레",
      "토마토",
      "MP5",
      "유아식"
    ],
    "sm": {
      "pans": [
        "MP5(전기)"
      ],
      "heat": "90°C 10분(토마토) → 230°C, 바포 울리면 카레 넣고 10~20°C 낮춰 다시 바포까지"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/glowup_24/223912446557"
    },
    "skills": []
  },
  {
    "id": "sm-9inch-mixed-veggie-steam",
    "title": "9인치 무수분 모둠 채소찜",
    "emoji": "🥦",
    "cuisine": "한식",
    "category": "채소",
    "time": 15,
    "level": "쉬움",
    "servings": 2,
    "desc": "물 없이 · 바포 약 7분 · 뜸 5분",
    "ingredients": [
      {
        "name": "여러 가지 채소",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "토마토",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "채소를 손질해 9인치 스킬렛에 담는다. 물은 넣지 않는다."
      },
      {
        "text": "뚜껑을 덮고 중불에서 바포 소리가 날 때까지 익힌다(대략 7분).",
        "timer": 7
      },
      {
        "text": "불을 끄고 뚜껑을 덮은 채 5분 뜸을 들인다.",
        "timer": 5
      }
    ],
    "tip": "토마토는 생으로보다 익혀 먹는 것이 더 좋음. 낮은 온도로 익혀 채소 색이 거의 변하지 않음.",
    "tags": [
      "채소찜",
      "무수분",
      "9인치",
      "토마토"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중불 → 바포 울리면(약 7분) 불 끄고 뜸 5분"
    },
    "source": {
      "title": "네이버 블로그 참고 레시피",
      "url": "https://m.blog.naver.com/moftt/224460334413"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-fresh-broccoli-florets",
    "title": "무수분 브로콜리 찜",
    "emoji": "🥦",
    "cuisine": "양식",
    "category": "채소",
    "time": 15,
    "level": "쉬움",
    "servings": 4,
    "desc": "물·기름 없이 · 씻은 물기로만 · 선명한 초록",
    "ingredients": [
      {
        "name": "브로콜리 송이",
        "amount": null,
        "unit": "",
        "note": "적당량 (1인분 약 1컵·71g 기준)"
      }
    ],
    "steps": [
      {
        "text": "브로콜리는 줄기를 2.5cm 정도 남기고 송이로 자른다."
      },
      {
        "text": "흐르는 물에 씻고 물기를 털지 말고 약간 남긴 채 소스팬에 담는다."
      },
      {
        "text": "뚜껑을 덮고 중불에 올린다. 바포가 울리기 시작할 때까지 기다린다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 5~7분 익힌다. 오래 익히지 않는다.",
        "timer": 7
      }
    ],
    "tip": "냉동 브로콜리는 씻지 말고 그대로 넣는다. 바포가 늦게 울리는 건 정상이다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬"
      ],
      "heat": "중불 → 바포 울리면 약불 5~7분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/fresh-broccoli-florets"
    },
    "skills": []
  },
  {
    "id": "sm-shikeumchi-namul",
    "title": "무수분 시금치나물",
    "emoji": "🥬",
    "cuisine": "한식",
    "category": "반찬",
    "time": 10,
    "level": "쉬움",
    "servings": 2,
    "desc": "데치지 않고 · 바포 울리면 불 끄기 · 영양 그대로",
    "ingredients": [
      {
        "name": "어린 시금치",
        "amount": 142,
        "unit": "g"
      },
      {
        "name": "마늘",
        "amount": 2,
        "unit": "쪽",
        "note": "곱게 갈기"
      },
      {
        "name": "생강",
        "amount": 1,
        "unit": "작은술",
        "note": "곱게 갈기"
      },
      {
        "name": "대파(쪽파)",
        "amount": 1,
        "unit": "대",
        "note": "다지기"
      },
      {
        "name": "참기름",
        "amount": 5,
        "unit": "ml"
      },
      {
        "name": "볶은 참깨",
        "amount": 3,
        "unit": "g"
      },
      {
        "name": "소금",
        "amount": 3,
        "unit": "g",
        "note": "1/2작은술"
      }
    ],
    "steps": [
      {
        "text": "시금치를 찬물에 씻어 체에 받치고 물기를 가볍게 턴다."
      },
      {
        "text": "작은 볼에 마늘·생강·파·참기름·참깨·소금을 섞어 양념을 만든다."
      },
      {
        "text": "시금치를 소스팬에 눌러 담고 뚜껑을 덮어 중불에 올린다."
      },
      {
        "text": "바포가 꾸준히 울리면 바로 불을 끄고 팬을 내려 뚜껑을 연다."
      },
      {
        "text": "집게로 시금치를 꺼내 물기를 털고 양념에 버무린다. 실온으로 낸다."
      }
    ],
    "tip": "매콤하게 먹으려면 고추장이나 핫소스를 조금 더한다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "1.5쿼트 소스팬"
      ],
      "heat": "중불 → 바포 꾸준히 울리면 불 끄기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/shikeumchi-namul"
    },
    "skills": []
  },
  {
    "id": "sm-stovetop-baked-potatoes",
    "title": "무수분 감자구이",
    "emoji": "🥔",
    "cuisine": "양식",
    "category": "간식",
    "time": 45,
    "level": "쉬움",
    "servings": 4,
    "desc": "오븐 없이 · 마른 팬에 단면 굽기 · 포슬포슬",
    "ingredients": [
      {
        "name": "감자",
        "amount": 4,
        "unit": "개"
      },
      {
        "name": "토핑(사워크림·치즈·쪽파·살사 등)",
        "amount": null,
        "unit": "",
        "note": "적당량, 선택"
      }
    ],
    "steps": [
      {
        "text": "감자를 반으로 자르고 자른 면에 열십자 칼집을 낸 뒤 키친타월로 물기를 닦는다."
      },
      {
        "text": "물기 없는 스킬렛에 자른 면이 바닥에 닿게 놓는다."
      },
      {
        "text": "뚜껑을 덮고 중불에 올려 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 30분 익힌다.",
        "timer": 30
      },
      {
        "text": "포크로 속을 부풀리듯 긁고 원하는 토핑을 올린다."
      }
    ],
    "tip": "토핑은 저지방 사워크림, 치즈, 쪽파, 살사, 볶은 버섯 등 취향대로.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "중불 → 바포 울리면 약불 30분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/tip/stovetop-baked-potatoes"
    },
    "skills": []
  },
  {
    "id": "sm-waterless-hard-cooked-eggs",
    "title": "물 없이 삶은 완숙 계란",
    "emoji": "🥚",
    "cuisine": "이색",
    "category": "간식",
    "time": 25,
    "level": "쉬움",
    "servings": 2,
    "desc": "젖은 키친타월 한 장 · 물 끓일 필요 없음 · 완숙",
    "ingredients": [
      {
        "name": "계란",
        "amount": null,
        "unit": "개",
        "note": "팬에 한 층으로 들어갈 만큼"
      },
      {
        "name": "키친타월",
        "amount": 1,
        "unit": "장",
        "note": "물에 적셔 접기"
      }
    ],
    "steps": [
      {
        "text": "젖은 키친타월을 접어 소스팬 바닥에 깐다."
      },
      {
        "text": "계란을 껍질째 채우고 뚜껑을 덮는다."
      },
      {
        "text": "중약불에 올려 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 가장 약한 불로 줄여 10~15분 익힌다. 계란 수가 많을수록 길게.",
        "timer": 15
      }
    ],
    "tip": "공식 안내도 바포 후 약불 15분 이내에서 원하는 익힘에 맞추라고 한다. 키친타월 대신 냉동 채소를 깔면 두 가지를 함께 익힐 수 있다.",
    "tags": [
      "kids",
      "night"
    ],
    "sm": {
      "pans": [
        "1쿼트 소스팬"
      ],
      "heat": "중약불 → 바포 울리면 최약불 10~15분"
    },
    "source": {
      "title": "블로그 참고 레시피",
      "url": "https://mediumclicklow.blogspot.com/2012/04/eggs.html"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-mexi-corn-on-the-cob",
    "title": "무수분 옥수수찜 (멕시칸 토핑)",
    "emoji": "🌽",
    "cuisine": "이색",
    "category": "간식",
    "time": 45,
    "level": "쉬움",
    "servings": 6,
    "desc": "옥수수 껍질을 깔고 · 물 없이 찌기 · 마요·치즈 토핑",
    "ingredients": [
      {
        "name": "옥수수",
        "amount": null,
        "unit": "개",
        "note": "로스터에 고르게 깔릴 만큼"
      },
      {
        "name": "마요네즈",
        "amount": 0.5,
        "unit": "컵",
        "note": "토핑"
      },
      {
        "name": "멕시칸 크레마(사워크림)",
        "amount": 0.5,
        "unit": "컵",
        "note": "토핑"
      },
      {
        "name": "라임즙",
        "amount": 2,
        "unit": "큰술",
        "note": "토핑"
      },
      {
        "name": "칠리파우더",
        "amount": 0.5,
        "unit": "작은술",
        "note": "토핑"
      },
      {
        "name": "커민 가루",
        "amount": 0.5,
        "unit": "작은술",
        "note": "토핑"
      },
      {
        "name": "코티하 치즈(부순 것)",
        "amount": 1,
        "unit": "컵",
        "note": "토핑"
      },
      {
        "name": "라임",
        "amount": 1,
        "unit": "개",
        "note": "웨지로 잘라 곁들임"
      }
    ],
    "steps": [
      {
        "text": "옥수수 끝을 자르고 껍질을 벗겨 따로 둔다."
      },
      {
        "text": "옥수수를 반으로 잘라 씻고 물기를 조금 남긴다."
      },
      {
        "text": "벗긴 껍질의 3/4을 씻어 로스터 바닥에 깐다."
      },
      {
        "text": "껍질 위에 옥수수를 고르게 올린다."
      },
      {
        "text": "뚜껑을 덮고 중불에서 약 25분, 바포가 꾸준히 울릴 때까지 익힌다.",
        "timer": 25
      },
      {
        "text": "불에서 내려 10분 그대로 둔다(뜸).",
        "timer": 10
      },
      {
        "text": "그대로 먹거나 토핑 재료를 섞어 발라 낸다."
      }
    ],
    "tip": "조리 중 뚜껑 둘레가 밀착(실링)되는지 확인한다. 가스·전기레인지에 따라 시간이 다를 수 있다. 공식 채소 가이드에는 껍질을 깔고 바포 후 약불 12~15분 방식도 있다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "10쿼트 로스터"
      ],
      "heat": "중불 약 25분(바포 꾸준히) → 불 끄고 10분 뜸"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/mexi-corn-cob"
    },
    "skills": []
  },
  {
    "id": "sm-butternut-squash",
    "title": "버터넛 호박 무수분 찜볶음",
    "emoji": "🎃",
    "cuisine": "양식",
    "category": "채소",
    "time": 30,
    "level": "쉬움",
    "servings": 4,
    "desc": "채 썬 호박 · 물 없이 익히기 · 시나몬 향",
    "ingredients": [
      {
        "name": "버터넛 호박",
        "amount": 907,
        "unit": "g",
        "note": "큰 것 1개"
      },
      {
        "name": "버터",
        "amount": 5,
        "unit": "g",
        "note": "1/2작은술"
      },
      {
        "name": "넛맥",
        "amount": 0.25,
        "unit": "작은술"
      },
      {
        "name": "시나몬",
        "amount": 0.25,
        "unit": "작은술"
      }
    ],
    "steps": [
      {
        "text": "호박을 길게 4등분해 씨를 뺀다."
      },
      {
        "text": "껍질을 벗기며 가늘게 채 썰어 스킬렛에 담는다."
      },
      {
        "text": "뚜껑을 덮고 중약불에서 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 약 15분 익힌다.",
        "timer": 15
      },
      {
        "text": "버터·넛맥·시나몬을 넣고 섞어 따뜻하게 낸다."
      }
    ],
    "tip": "원 레시피는 샐러드마스터 머신 1번 콘으로 가늘게 간다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "9인치 스킬렛"
      ],
      "heat": "중약불 → 바포 울리면 약불 15분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/butternut-squash"
    },
    "skills": []
  },
  {
    "id": "sm-sweet-potato-pear-mash",
    "title": "고구마 배 매시 (아기 이유식)",
    "emoji": "🍠",
    "cuisine": "양식",
    "category": "간식",
    "time": 30,
    "level": "쉬움",
    "servings": 6,
    "desc": "고구마+배 · 물 없이 익혀 으깨기 · 자연 단맛",
    "ingredients": [
      {
        "name": "배",
        "amount": 1,
        "unit": "개",
        "note": "중간 크기, 채 썰기"
      },
      {
        "name": "고구마",
        "amount": 2,
        "unit": "개",
        "note": "중간 크기, 껍질 벗겨 채 썰기"
      },
      {
        "name": "소금",
        "amount": null,
        "unit": "",
        "note": "한 꼬집"
      },
      {
        "name": "시나몬",
        "amount": null,
        "unit": "",
        "note": "한 꼬집, 선택"
      },
      {
        "name": "코코넛오일 또는 버터",
        "amount": 15,
        "unit": "ml",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "채 썬 배를 소스팬 바닥에 먼저 깐다."
      },
      {
        "text": "그 위에 채 썬 고구마를 올린다."
      },
      {
        "text": "소금·시나몬·코코넛오일을 넣는다(선택)."
      },
      {
        "text": "뚜껑을 덮고 중불에 올린다. 바포가 꾸준히 울리면 약불로 줄여 15~20분, 부드러워질 때까지 익힌다.",
        "timer": 20
      },
      {
        "text": "뚜껑을 열고 매셔로 으깨거나 푸드프로세서로 곱게 간다."
      }
    ],
    "tip": "팬케이크·머핀 반죽에 조금 섞어도 좋다. 지방을 약간 넣으면 베타카로틴 흡수에 도움이 된다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬"
      ],
      "heat": "중불 → 바포 꾸준히 울리면 약불 15~20분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/sweet-potato-pear-mash"
    },
    "skills": []
  },
  {
    "id": "sm-brown-sugar-sweet-potatoes",
    "title": "브라운슈가 고구마 조림",
    "emoji": "🍠",
    "cuisine": "양식",
    "category": "간식",
    "time": 35,
    "level": "쉬움",
    "servings": 6,
    "desc": "버터·흑설탕 · 물 없이 조리기 · 마시멜로 선택",
    "ingredients": [
      {
        "name": "고구마",
        "amount": 4,
        "unit": "개",
        "note": "4~5개, 얇게 썰기"
      },
      {
        "name": "흑설탕",
        "amount": 0.75,
        "unit": "컵",
        "note": "꾹 눌러 담기"
      },
      {
        "name": "버터",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "펌킨파이 스파이스",
        "amount": 1,
        "unit": "큰술",
        "note": "선택"
      },
      {
        "name": "바닐라 익스트랙",
        "amount": 1,
        "unit": "큰술",
        "note": "선택"
      },
      {
        "name": "미니 마시멜로",
        "amount": 2,
        "unit": "컵",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "로스터를 중약불에 올리고 버터·흑설탕(·스파이스)을 녹인다."
      },
      {
        "text": "바닐라와 썬 고구마를 넣고 골고루 버무린다."
      },
      {
        "text": "뚜껑을 덮고 중불로 올려 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 고구마가 부드러워질 때까지 15~20분 익힌다.",
        "timer": 20
      },
      {
        "text": "원하면 마시멜로를 올리고 오븐 브로일러에 1분 이내로 살짝 그을린다."
      }
    ],
    "tip": "마시멜로 단계는 오븐이 필요하니 생략해도 된다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "4~5쿼트 로스터"
      ],
      "heat": "중약불로 버터 녹이기 → 중불 → 바포 울리면 약불 15~20분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러)",
      "url": "https://dylsaladmaster.blogspot.com/2015/11/sweet-potatoes.html"
    },
    "skills": []
  },
  {
    "id": "sm-potato-cauliflower-mash",
    "title": "감자 콜리플라워 매시",
    "emoji": "🥔",
    "cuisine": "양식",
    "category": "채소",
    "time": 45,
    "level": "쉬움",
    "servings": 8,
    "desc": "스팀 바스켓으로 찌기 · 치즈·차이브 · 부드러운 곁들이",
    "ingredients": [
      {
        "name": "유콘골드 감자",
        "amount": 454,
        "unit": "g",
        "note": "껍질 벗겨 깍둑썰기"
      },
      {
        "name": "콜리플라워",
        "amount": 227,
        "unit": "g",
        "note": "송이로"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "컵",
        "note": "팬 바닥용"
      },
      {
        "name": "채소 육수",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "파르메산 또는 체다 치즈",
        "amount": 27,
        "unit": "g",
        "note": "1/3컵"
      },
      {
        "name": "차이브 또는 바질",
        "amount": 6,
        "unit": "g",
        "note": "다지기"
      },
      {
        "name": "소금",
        "amount": 3,
        "unit": "g",
        "note": "1/2작은술"
      }
    ],
    "steps": [
      {
        "text": "소스팬 바닥에 물 2컵을 붓는다."
      },
      {
        "text": "감자와 콜리플라워를 컬리너리 바스켓에 담아 팬에 넣고 뚜껑을 덮는다."
      },
      {
        "text": "중불에 올려 바포가 꾸준히 울리면 약불로 줄여 20~30분, 부드러워질 때까지 익힌다.",
        "timer": 30
      },
      {
        "text": "바스켓을 꺼내 내용물을 볼에 옮긴다."
      },
      {
        "text": "매셔로 으깨며 육수로 농도를 맞추고 치즈·차이브·소금을 넣어 섞는다."
      }
    ],
    "tip": "감자 대신 붉은 감자나 고구마를 써도 된다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬",
        "2.5쿼트 컬리너리 바스켓"
      ],
      "heat": "중불 → 바포 꾸준히 울리면 약불 20~30분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/potato-cauliflower-mash"
    },
    "skills": []
  },
  {
    "id": "sm-vegetables-creamy-garlic",
    "title": "모둠 채소찜 마늘크림소스",
    "emoji": "🥕",
    "cuisine": "양식",
    "category": "채소",
    "time": 25,
    "level": "쉬움",
    "servings": 5,
    "desc": "당근·파프리카·아스파라거스·브로콜리 · 무수분 찜 · 마늘소스",
    "ingredients": [
      {
        "name": "당근",
        "amount": 96,
        "unit": "g",
        "note": "썰기 (미니당근 3/4컵 또는 당근 2개)"
      },
      {
        "name": "피망(빨강 또는 초록)",
        "amount": 1,
        "unit": "개",
        "note": "2cm 조각"
      },
      {
        "name": "아스파라거스",
        "amount": 134,
        "unit": "g",
        "note": "2.5cm 길이"
      },
      {
        "name": "브로콜리",
        "amount": 71,
        "unit": "g",
        "note": "1컵"
      },
      {
        "name": "콜리플라워",
        "amount": 71,
        "unit": "g",
        "note": "1컵"
      },
      {
        "name": "마늘",
        "amount": 4,
        "unit": "쪽",
        "note": "곱게 갈기"
      },
      {
        "name": "무지방 마요네즈",
        "amount": 80,
        "unit": "g"
      },
      {
        "name": "저지방 우유",
        "amount": 80,
        "unit": "ml"
      },
      {
        "name": "파슬리",
        "amount": 8,
        "unit": "g",
        "note": "다지기"
      }
    ],
    "steps": [
      {
        "text": "소스팬을 중불에 올린다. 채소는 씻어서 물기를 닦지 않는다."
      },
      {
        "text": "물방울을 떨어뜨려 튀며 사라지면 채소를 넣고 뚜껑을 덮는다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 9~12분, 아삭하게 익힌다.",
        "timer": 12
      },
      {
        "text": "채소를 볼에 옮기고 국물이 있으면 따라낸다."
      },
      {
        "text": "스킬렛을 중불에 올려 마늘을 노릇하게 볶고 불을 끈 뒤 마요네즈·우유를 섞는다."
      },
      {
        "text": "소스를 채소에 버무리고 파슬리를 뿌려 따뜻하게 낸다."
      }
    ],
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "3쿼트 소스팬",
        "8인치 고메 스킬렛"
      ],
      "heat": "중불 예열 → 바포 울리면 약불 9~12분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/vegetables-creamy-garlic-sauce"
    },
    "skills": []
  },
  {
    "id": "sm-vegetable-medley",
    "title": "4색 채소 모둠찜",
    "emoji": "🥗",
    "cuisine": "양식",
    "category": "채소",
    "time": 25,
    "level": "쉬움",
    "servings": 6,
    "desc": "옥수수·완두·양배추·당근 · 한 팬에 구역 나눠 · 물 없이",
    "ingredients": [
      {
        "name": "냉동 옥수수",
        "amount": 340,
        "unit": "g"
      },
      {
        "name": "냉동 완두콩",
        "amount": 340,
        "unit": "g"
      },
      {
        "name": "양배추",
        "amount": 0.25,
        "unit": "통",
        "note": "채 썰기"
      },
      {
        "name": "당근",
        "amount": null,
        "unit": "",
        "note": "적당량, 채 썰기"
      }
    ],
    "steps": [
      {
        "text": "옥수수·완두콩·양배추·당근을 스킬렛 안에 네 구역으로 나눠 담는다."
      },
      {
        "text": "뚜껑을 덮고 중불에 올려 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 10분 더 익힌다.",
        "timer": 10
      }
    ],
    "tip": "구역별로 담으면 색이 섞이지 않아 아이 식판 반찬으로 좋다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "중불 → 바포 울리면 약불 10분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/saladmaster-vegetable-medley"
    },
    "skills": []
  },
  {
    "id": "sm-sauteed-spinach-tomatoes",
    "title": "시금치 방울토마토 볶음",
    "emoji": "🍅",
    "cuisine": "양식",
    "category": "반찬",
    "time": 10,
    "level": "쉬움",
    "servings": 4,
    "desc": "마늘 향 · 토마토 익혀 먹기 · 10분 완성",
    "ingredients": [
      {
        "name": "마늘",
        "amount": 6,
        "unit": "쪽",
        "note": "곱게 갈기"
      },
      {
        "name": "방울토마토",
        "amount": 15,
        "unit": "개",
        "note": "반으로 자르기"
      },
      {
        "name": "채소 육수",
        "amount": 30,
        "unit": "ml"
      },
      {
        "name": "시금치",
        "amount": 142,
        "unit": "g"
      }
    ],
    "steps": [
      {
        "text": "스킬렛을 중불에 올려 마늘을 볶는다."
      },
      {
        "text": "마늘이 노릇해지면 토마토와 육수를 넣고 시금치를 위에 살짝 올린다."
      },
      {
        "text": "뚜껑을 덮고 시금치가 숨이 죽을 때까지 3~5분 익힌다.",
        "timer": 5
      },
      {
        "text": "살살 섞어 낸다."
      }
    ],
    "tip": "비타민 A·C와 라이코펜이 풍부한 곁들이 반찬이다.",
    "tags": [],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "중불 → 뚜껑 덮고 3~5분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/sauteed-spinach-tomatoes"
    },
    "skills": []
  },
  {
    "id": "sm-zucchini-fritters",
    "title": "애호박 페타 전",
    "emoji": "🥒",
    "cuisine": "양식",
    "category": "반찬",
    "time": 30,
    "level": "보통",
    "servings": 5,
    "desc": "기름 없이 · 뚜껑 덮어 굽기 · 아이 간식 전",
    "ingredients": [
      {
        "name": "애호박(주키니)",
        "amount": 248,
        "unit": "g",
        "note": "2컵, 곱게 채 썰기"
      },
      {
        "name": "허브(로즈마리·파슬리 등)",
        "amount": 1,
        "unit": "큰술",
        "note": "다지기"
      },
      {
        "name": "쪽파",
        "amount": 2,
        "unit": "대",
        "note": "다지기"
      },
      {
        "name": "계란",
        "amount": 1,
        "unit": "개"
      },
      {
        "name": "페타 치즈",
        "amount": 38,
        "unit": "g",
        "note": "부수기"
      },
      {
        "name": "통밀가루",
        "amount": 40,
        "unit": "g"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "약간"
      }
    ],
    "steps": [
      {
        "text": "모든 재료를 볼에 넣고 잘 섞는다."
      },
      {
        "text": "스킬렛을 중약불로 예열한다. 물방울이 튀며 사라지면 준비 완료."
      },
      {
        "text": "반죽을 숟가락으로 떠 지름 10cm 정도로 눌러 2~3개씩 올린다."
      },
      {
        "text": "3쿼트 소스팬이나 9인치 스킬렛 뚜껑을 덮고 노릇해질 때까지 약 4분 굽는다.",
        "timer": 4
      },
      {
        "text": "뒤집어 다른 면도 약 4분 노릇하게 굽는다.",
        "timer": 4
      }
    ],
    "tip": "10~12장이 나온다. 허브는 로즈마리·타라곤·세이지·파슬리가 잘 어울린다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "8인치 고메 스킬렛"
      ],
      "heat": "중약불 예열 → 뚜껑 덮고 앞뒤 4분씩"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/zucchini-fritters"
    },
    "skills": []
  },
  {
    "id": "sm-bite-sized-vegetable-pancakes",
    "title": "한입 채소전",
    "emoji": "🥞",
    "cuisine": "양식",
    "category": "간식",
    "time": 40,
    "level": "보통",
    "servings": 10,
    "desc": "애호박·당근·고구마 · 옥수수가루 반죽 · 아이 핑거푸드",
    "ingredients": [
      {
        "name": "애호박 또는 여름호박",
        "amount": 248,
        "unit": "g",
        "note": "2컵, 곱게 채 썰기"
      },
      {
        "name": "당근",
        "amount": 128,
        "unit": "g",
        "note": "1컵, 곱게 채 썰기"
      },
      {
        "name": "고구마",
        "amount": 248,
        "unit": "g",
        "note": "2컵, 곱게 채 썰기"
      },
      {
        "name": "쪽파",
        "amount": 2,
        "unit": "대",
        "note": "다지기"
      },
      {
        "name": "옥수수가루",
        "amount": 159,
        "unit": "g",
        "note": "1컵"
      },
      {
        "name": "베이킹파우더",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "말린 바질",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "소금",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "계란",
        "amount": 2,
        "unit": "개"
      }
    ],
    "steps": [
      {
        "text": "애호박·당근·고구마를 볼에 채 썰어 넣고 쪽파와 섞는다."
      },
      {
        "text": "작은 볼에 옥수수가루·베이킹파우더·바질·소금을 섞어 채소에 넣는다."
      },
      {
        "text": "계란을 풀어 붓고 약간 끈기 있게 섞는다."
      },
      {
        "text": "반죽을 2큰술씩 떠 동그랗게 빚어 지름 6cm 정도로 납작하게 만든다."
      },
      {
        "text": "스킬렛을 중불로 7~9분 예열한다. 물방울이 튀며 사라지면 된다.",
        "timer": 9
      },
      {
        "text": "겹치지 않게 올려 한 면당 3~4분씩 노릇하게 굽는다.",
        "timer": 4
      }
    ],
    "tip": "약 30장이 나온다. 사과소스·플레인 요거트를 곁들이면 좋다. 고구마 대신 감자도 된다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "10인치 고메 스킬렛"
      ],
      "heat": "중불 예열 7~9분 → 앞뒤 3~4분씩"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/bite-sized-vegetable-pancakes"
    },
    "skills": []
  },
  {
    "id": "sm-applesauce",
    "title": "무설탕 사과소스",
    "emoji": "🍎",
    "cuisine": "양식",
    "category": "디저트",
    "time": 35,
    "level": "쉬움",
    "servings": 5,
    "desc": "사과만 · 물·설탕 없이 · 아이 간식·토핑",
    "ingredients": [
      {
        "name": "베이킹용 사과",
        "amount": 4,
        "unit": "개",
        "note": "큰 것 4~5개, 채 썰기(껍질은 선택)"
      },
      {
        "name": "시나몬",
        "amount": null,
        "unit": "",
        "note": "약간, 선택"
      }
    ],
    "steps": [
      {
        "text": "사과를 채 썰어 로스터에 바로 담고 원하면 시나몬을 뿌린다."
      },
      {
        "text": "뚜껑을 덮고 중불에 올려 바포가 울릴 때까지 둔다."
      },
      {
        "text": "바포가 울리면 약불로 줄여 약 15~20분 익힌다.",
        "timer": 20
      },
      {
        "text": "포크로 으깨질 만큼 부드러워지면 원하는 질감으로 으깬다."
      },
      {
        "text": "식혀서 냉장 보관한다."
      }
    ],
    "tip": "아침 요거트·팬케이크 토핑이나 케이크 위에 올려도 좋다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "4쿼트 로스터"
      ],
      "heat": "중불 → 바포 울리면 약불 15~20분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/applesauce"
    },
    "skills": []
  },
  {
    "id": "sm-oil-free-popcorn",
    "title": "기름 없는 팝콘",
    "emoji": "🍿",
    "cuisine": "양식",
    "category": "간식",
    "time": 12,
    "level": "쉬움",
    "servings": 4,
    "desc": "옥수수 알갱이만 · 기름 0 · 야식·영화 간식",
    "ingredients": [
      {
        "name": "팝콘용 옥수수(흰색)",
        "amount": 1,
        "unit": "컵"
      },
      {
        "name": "칠리파우더 또는 뉴트리셔널 이스트",
        "amount": null,
        "unit": "",
        "note": "약간, 선택"
      }
    ],
    "steps": [
      {
        "text": "전기 오일코어 스킬렛 바닥에 옥수수 알갱이를 한 층으로 깐다."
      },
      {
        "text": "뚜껑을 덮고 온도를 225°C(435°F)에 맞춘다."
      },
      {
        "text": "약 10분간 튀긴다. 터지는 소리가 멎으면 전원을 뽑고 뚜껑을 연다.",
        "timer": 10
      }
    ],
    "tip": "칠리파우더로 매콤하게, 뉴트리셔널 이스트로 치즈 맛을 낼 수 있다. 가스레인지용 스킬렛이 아니라 전기 스킬렛 레시피다.",
    "tags": [
      "kids",
      "night"
    ],
    "sm": {
      "pans": [
        "10인치 전기 오일코어 스킬렛"
      ],
      "heat": "225°C(435°F) 약 10분 → 소리 멎으면 전원 끄기"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/electric-skillet-popcorn"
    },
    "skills": []
  },
  {
    "id": "sm-japanese-braised-eggplant",
    "title": "일본식 가지조림 (나스 니비타시)",
    "emoji": "🍆",
    "cuisine": "이색",
    "category": "반찬",
    "time": 45,
    "level": "보통",
    "servings": 4,
    "desc": "다시 국물 · 껍질 쪽 굽고 조리기 · 차갑게도 OK",
    "ingredients": [
      {
        "name": "가지",
        "amount": 907,
        "unit": "g",
        "note": "가늘고 긴 가지 권장"
      },
      {
        "name": "물",
        "amount": 296,
        "unit": "ml"
      },
      {
        "name": "다시마",
        "amount": 1,
        "unit": "조각",
        "note": "5cm"
      },
      {
        "name": "가쓰오부시",
        "amount": 42,
        "unit": "g",
        "note": "1/4컵"
      },
      {
        "name": "생강",
        "amount": 9,
        "unit": "g",
        "note": "곱게 갈기"
      },
      {
        "name": "간장(타마리)",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "미림",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "쪽파",
        "amount": 3,
        "unit": "대",
        "note": "다지기"
      }
    ],
    "steps": [
      {
        "text": "미니 브레이저를 중불로 7~9분 예열한다. 물방울이 튀며 사라지면 된다.",
        "timer": 9
      },
      {
        "text": "예열하는 동안 가지 꼭지를 자르고 길게 반 갈라 껍질에 얕은 칼집을 낸 뒤 7~8cm로 어슷 썬다."
      },
      {
        "text": "소스팬에 물을 끓여 가쓰오부시·다시마를 넣고 2분 끓인 뒤 걸러 다시를 만든다.",
        "timer": 2
      },
      {
        "text": "다시에 생강·간장·미림을 섞는다."
      },
      {
        "text": "가지를 실온 물에 2~3분 담갔다가 건져 물기를 턴다.",
        "timer": 3
      },
      {
        "text": "가지를 껍질 쪽부터 5~8분 노릇하게 굽고 뒤집어 조림장을 붓는다.",
        "timer": 8
      },
      {
        "text": "뚜껑을 덮고 바포가 꾸준히 울리면 약불로 줄여 15~20분, 아주 부드러워질 때까지 조린다.",
        "timer": 20
      },
      {
        "text": "불에서 내려 뚜껑을 열고 팬째 실온까지 식힌 뒤 쪽파를 올린다."
      }
    ],
    "tip": "채식이면 가쓰오부시를 빼고, 매콤하게 하려면 고춧가루를 한두 꼬집 넣는다.",
    "tags": [],
    "sm": {
      "pans": [
        "4.5쿼트 미니 브레이저",
        "1쿼트 소스팬"
      ],
      "heat": "중불 예열 → 굽기 → 바포 꾸준히 울리면 약불 15~20분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/japanese-style-braised-eggplant"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-fresh-brussels-sprouts",
    "title": "방울양배추 찜",
    "emoji": "🥬",
    "cuisine": "양식",
    "category": "채소",
    "time": 25,
    "level": "쉬움",
    "servings": 6,
    "desc": "스팀 인셋 · 바포 후 약불 10분 · 쓴맛 없이",
    "ingredients": [
      {
        "name": "방울양배추",
        "amount": 36,
        "unit": "개"
      },
      {
        "name": "물",
        "amount": null,
        "unit": "",
        "note": "팬 바닥 2.5cm 높이"
      }
    ],
    "steps": [
      {
        "text": "방울양배추를 흐르는 물에 깨끗이 씻는다."
      },
      {
        "text": "소스팬에 물을 2.5cm 정도 붓고 스팀 인셋을 넣은 뒤 방울양배추를 담고 뚜껑을 덮는다."
      },
      {
        "text": "중불에 올려 바포가 꾸준히 울리면 약불로 줄여 10분 익힌다.",
        "timer": 10
      }
    ],
    "tip": "냉동은 바포 후 약 15분. 너무 오래 익히면 쓴맛이 난다. 크기가 비슷한 것을 고르면 고르게 익는다.",
    "tags": [],
    "sm": {
      "pans": [
        "3쿼트 소스팬",
        "3쿼트 스팀 인셋"
      ],
      "heat": "중불 → 바포 꾸준히 울리면 약불 10분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피",
      "url": "https://recipes.saladmaster.com/recipe/fresh-brussels-sprouts"
    },
    "skills": []
  },
  {
    "id": "sm-soy-glazed-salmon",
    "title": "간장 글레이즈 연어 채소찜",
    "emoji": "🐟",
    "cuisine": "양식",
    "category": "메인",
    "time": 30,
    "level": "쉬움",
    "servings": 2,
    "desc": "원팬 · 랙 위 연어 스팀 · 아래는 채소",
    "ingredients": [
      {
        "name": "노란 호박(옐로 스쿼시)",
        "amount": 1,
        "unit": "개",
        "note": "중간 크기, 4번 콘으로 슬라이스 · 애호박으로 대체 가능"
      },
      {
        "name": "적양파",
        "amount": 1,
        "unit": "개",
        "note": "중간 크기, 큼직하게"
      },
      {
        "name": "빨강 파프리카",
        "amount": 1,
        "unit": "개",
        "note": "큰 것(작은 것은 2개), 큼직하게"
      },
      {
        "name": "브로콜리",
        "amount": 1,
        "unit": "송이",
        "note": "작은 것, 송이로 나눔"
      },
      {
        "name": "연어 필레",
        "amount": 1,
        "unit": "조각"
      },
      {
        "name": "간장",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "레몬즙",
        "amount": 1,
        "unit": "개분",
        "note": "작은 레몬"
      },
      {
        "name": "꿀",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "약간(선택)"
      }
    ],
    "steps": [
      {
        "text": "샐러드머신 4번 콘으로 노란 호박을 스킬렛에 바로 썰어 넣는다."
      },
      {
        "text": "적양파·파프리카·브로콜리를 줄지어 담아 팬의 2/3 정도까지 채운다."
      },
      {
        "text": "랙 다리 자리를 비우고 유틸리티 랙을 올린 뒤, 소금·후추한 연어를 랙 위에 얹는다."
      },
      {
        "text": "간장·마늘·레몬즙·꿀을 섞어 연어와 채소 위에 붓는다."
      },
      {
        "text": "뚜껑을 덮고 중불로 10분 — 이 무렵 바포밸브가 울리기 시작한다.",
        "timer": 10
      },
      {
        "text": "약불로 줄여 10분 더 익힌다. 더 익히려면 5분 추가.",
        "timer": 10
      },
      {
        "text": "연어를 꺼내고 랙을 조심히 빼낸 뒤 채소와 함께 담고 남은 소스를 끼얹는다."
      }
    ],
    "tip": "랙은 매우 뜨거우니 집게나 포크 두 개로 들어낸다. 브로콜리 대신 방울양배추·아스파라거스도 좋다.",
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "10인치 딥 스킬렛(유틸리티 랙)",
        "샐러드머신 4번 콘"
      ],
      "heat": "뚜껑 덮고 중불 10분(바포 울림) → 약불 10분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피 (10인치 딥 스킬렛 레시피 모음)",
      "url": "https://saladmaster.com/en-us/press-releases/great-recipes-for-the-10-deep-skillet"
    },
    "skills": []
  },
  {
    "id": "sm-chicken-piccata",
    "title": "치킨 피카타 & 아스파라거스",
    "emoji": "🍋",
    "cuisine": "양식",
    "category": "메인",
    "time": 45,
    "level": "보통",
    "servings": 3,
    "desc": "레몬·케이퍼 버터소스 · 원팬 닭가슴살",
    "ingredients": [
      {
        "name": "닭가슴살",
        "amount": 3,
        "unit": "쪽",
        "note": "껍질·뼈 없는 것"
      },
      {
        "name": "양파",
        "amount": 1,
        "unit": "개",
        "note": "작은 것, 2번 콘"
      },
      {
        "name": "마늘",
        "amount": 2,
        "unit": "쪽",
        "note": "2번 콘"
      },
      {
        "name": "저염 닭육수",
        "amount": 360,
        "unit": "ml",
        "note": "1과 1/2컵"
      },
      {
        "name": "레몬즙",
        "amount": 1,
        "unit": "개분"
      },
      {
        "name": "케이퍼",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵, 물기 제거"
      },
      {
        "name": "무염 버터",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "생크림",
        "amount": 80,
        "unit": "ml",
        "note": "1/3컵"
      },
      {
        "name": "아스파라거스",
        "amount": 1,
        "unit": "단",
        "note": "밑동 제거"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "스킬렛을 중불로 6~8분 예열 — 물방울이 튀며 굴러다니면 준비 완료.",
        "timer": 8
      },
      {
        "text": "소금·후추한 닭가슴살을 넣고 뚜껑을 살짝 열어 한 면 7분.",
        "timer": 7
      },
      {
        "text": "뒤집어 7분 더, 노릇하게 익힌 뒤 꺼내 둔다.",
        "timer": 7
      },
      {
        "text": "같은 팬에 양파·마늘을 넣고 3분 30초 가볍게 볶는다.",
        "timer": 3.5
      },
      {
        "text": "닭육수·레몬즙·케이퍼를 넣고 바닥의 눌은 맛을 긁어 섞는다."
      },
      {
        "text": "뚜껑을 덮고 중약불에서 10분 끓여 소스를 졸인다.",
        "timer": 10
      },
      {
        "text": "불에서 내려 버터를 녹여 섞고 생크림을 넣는다."
      },
      {
        "text": "닭을 다시 넣고 그 위에 랙을 올려 아스파라거스를 얹는다. 뚜껑 덮고 중불 7분.",
        "timer": 7
      },
      {
        "text": "아스파라거스 위에 닭을 담고 소스를 끼얹는다."
      }
    ],
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "10인치 딥 스킬렛(유틸리티 랙)",
        "샐러드머신 2번 콘"
      ],
      "heat": "중불 예열 6~8분 → 굽기 7+7분 → 소스 중약불 10분 → 중불 7분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피 (10인치 딥 스킬렛 레시피 모음)",
      "url": "https://saladmaster.com/en-us/press-releases/great-recipes-for-the-10-deep-skillet"
    },
    "skills": []
  },
  {
    "id": "sm-chimichurri-shrimp-rice",
    "title": "치미추리 새우 & 스패니시 라이스",
    "emoji": "🦐",
    "cuisine": "이색",
    "category": "메인",
    "time": 30,
    "level": "보통",
    "servings": 4,
    "desc": "고수 소스 새우꼬치 · 토마토 라이스 원팬",
    "ingredients": [
      {
        "name": "새우",
        "amount": 454,
        "unit": "g",
        "note": "1lb, 내장·껍질 제거"
      },
      {
        "name": "고수",
        "amount": 1,
        "unit": "단",
        "note": "잎·줄기 다짐"
      },
      {
        "name": "레몬즙",
        "amount": 1,
        "unit": "개분",
        "note": "큰 레몬"
      },
      {
        "name": "칠리 플레이크",
        "amount": 1,
        "unit": "작은술",
        "note": "1~2작은술"
      },
      {
        "name": "레드와인 식초",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "엑스트라버진 올리브유",
        "amount": 240,
        "unit": "ml",
        "note": "1컵"
      },
      {
        "name": "마늘",
        "amount": 6,
        "unit": "쪽",
        "note": "다짐"
      },
      {
        "name": "샬롯",
        "amount": 2,
        "unit": "개",
        "note": "다짐"
      },
      {
        "name": "자스민 쌀",
        "amount": 360,
        "unit": "ml",
        "note": "1과 1/2컵, 씻어서"
      },
      {
        "name": "로마 토마토",
        "amount": 2,
        "unit": "개",
        "note": "중간 크기"
      },
      {
        "name": "양파",
        "amount": 0.25,
        "unit": "개",
        "note": "중간 크기 1/4"
      },
      {
        "name": "마늘(라이스용)",
        "amount": 2,
        "unit": "쪽"
      },
      {
        "name": "토마토소스",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "물",
        "amount": 480,
        "unit": "ml",
        "note": "2컵"
      },
      {
        "name": "치킨 부용 큐브",
        "amount": 1,
        "unit": "개"
      }
    ],
    "steps": [
      {
        "text": "치미추리 재료를 모두 섞고, 새우를 꼬치당 4~5마리씩 꿰어 소스를 발라 15분 재운다.",
        "timer": 15
      },
      {
        "text": "블렌더에 토마토·양파·마늘·부용 큐브·물을 넣고 곱게 간다."
      },
      {
        "text": "스킬렛에 쌀과 간 토마토물을 넣고 보글보글 끓인 뒤 뚜껑 덮고 약불로 10분.",
        "timer": 10
      },
      {
        "text": "뚜껑을 열고 랙을 밥 위에 바닥까지 눌러 넣는다."
      },
      {
        "text": "새우꼬치를 랙 위에 올리고 뚜껑 덮어 5분.",
        "timer": 5
      },
      {
        "text": "꼬치를 빼고 라이스와 함께 담는다."
      }
    ],
    "tip": "라이스에 옥수수·완두콩을 넣어도 좋고, 남은 치미추리는 스테이크·샐러드 드레싱으로 쓴다.",
    "tags": [],
    "sm": {
      "pans": [
        "10인치 딥 스킬렛(유틸리티 랙)"
      ],
      "heat": "끓어오르면 뚜껑 덮고 약불 10분 → 랙에 새우 올려 5분"
    },
    "source": {
      "title": "샐러드마스터 공식 레시피 (10인치 딥 스킬렛 레시피 모음)",
      "url": "https://saladmaster.com/en-us/press-releases/great-recipes-for-the-10-deep-skillet"
    },
    "skills": [
      "rice"
    ]
  },
  {
    "id": "sm-kung-pao-beef-zoodles",
    "title": "쿵파오 비프 주키니면",
    "emoji": "🌶️",
    "cuisine": "이색",
    "category": "중국",
    "time": 30,
    "level": "보통",
    "servings": 4,
    "desc": "매콤달콤 쿵파오 소스 · 면 대신 주키니",
    "ingredients": [
      {
        "name": "주키니",
        "amount": 4,
        "unit": "개",
        "note": "중간 크기, 2번 콘으로 면 모양"
      },
      {
        "name": "스테이크용 소고기",
        "amount": 454,
        "unit": "g",
        "note": "16oz, 2.5cm 크기로"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "빨강 파프리카",
        "amount": 1,
        "unit": "개",
        "note": "3번 콘"
      },
      {
        "name": "참기름",
        "amount": 2,
        "unit": "작은술"
      },
      {
        "name": "마늘",
        "amount": 4,
        "unit": "쪽",
        "note": "1번 콘"
      },
      {
        "name": "생강",
        "amount": 2,
        "unit": "작은술",
        "note": "1번 콘"
      },
      {
        "name": "볶은 땅콩",
        "amount": 4,
        "unit": "큰술",
        "note": "부순 것"
      },
      {
        "name": "쪽파",
        "amount": 4,
        "unit": "큰술",
        "note": "송송"
      },
      {
        "name": "간장",
        "amount": 3,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "발사믹 식초",
        "amount": 2,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "해선장",
        "amount": 2,
        "unit": "작은술",
        "note": "소스"
      },
      {
        "name": "레드 칠리 페이스트",
        "amount": 1,
        "unit": "큰술",
        "note": "소스"
      },
      {
        "name": "스테비아(또는 설탕)",
        "amount": 4,
        "unit": "작은술",
        "note": "소스"
      }
    ],
    "steps": [
      {
        "text": "샐러드머신 2번 콘으로 주키니를 면처럼 썰어 둔다."
      },
      {
        "text": "소금·후추한 소고기를 스킬렛에서 중강불로 겉면을 굽는다."
      },
      {
        "text": "중불로 낮추고 파프리카·참기름·마늘·생강을 넣는다. 뚜껑 덮고 바포밸브가 울릴 때까지 익힌다."
      },
      {
        "text": "약불로 줄여 약 10분 익히는 동안 소스 재료를 섞어 둔다.",
        "timer": 10
      },
      {
        "text": "소스를 붓고 한 번 데운다."
      },
      {
        "text": "불에서 내려 주키니면을 넣고 버무린 뒤 땅콩·쪽파를 올려 바로 낸다."
      }
    ],
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "10인치 고메 스킬렛",
        "샐러드머신 1·2·3번 콘"
      ],
      "heat": "중강불 굽기 → 중불 바포 울리면 약불 10분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2019/04/kung-pao-beef-zoodles.html"
    },
    "skills": []
  },
  {
    "id": "sm-honey-garlic-chicken",
    "title": "허니 갈릭 치킨 볶음",
    "emoji": "🍯",
    "cuisine": "이색",
    "category": "중국",
    "time": 30,
    "level": "쉬움",
    "servings": 4,
    "desc": "단짠 꿀간장 · 무수분 브로콜리 · 덮밥용",
    "ingredients": [
      {
        "name": "닭가슴살",
        "amount": 454,
        "unit": "g",
        "note": "1lb, 한입 크기"
      },
      {
        "name": "브로콜리",
        "amount": 480,
        "unit": "ml",
        "note": "2컵, 송이"
      },
      {
        "name": "당근",
        "amount": 240,
        "unit": "ml",
        "note": "1컵, 4번 또는 5번 콘"
      },
      {
        "name": "마늘",
        "amount": 4,
        "unit": "쪽",
        "note": "1번 콘"
      },
      {
        "name": "저염 닭육수",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "꿀",
        "amount": 3,
        "unit": "큰술"
      },
      {
        "name": "간장",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "전분",
        "amount": 2,
        "unit": "작은술"
      },
      {
        "name": "찬물",
        "amount": 1,
        "unit": "큰술",
        "note": "전분 풀기용"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "스킬렛에 브로콜리·당근을 넣고 뚜껑 덮어 중불. 바포밸브가 울리면 약불로 약 4분 — 아삭하고 색이 선명할 때 꺼낸다.",
        "timer": 4
      },
      {
        "text": "팬을 중강불로 올리고 소금·후추한 닭고기를 굴려 가며 노릇하게 완전히 익힌다."
      },
      {
        "text": "마늘을 넣고 살짝 볶은 뒤 채소를 다시 넣어 뚜껑 덮고 데운다."
      },
      {
        "text": "닭육수·꿀·간장 섞은 소스를 붓고 30초 끓인다.",
        "timer": 0.5
      },
      {
        "text": "물전분을 넣고 끓어오르면 1분 더 — 소스가 걸쭉해지기 시작하면 완성.",
        "timer": 1
      },
      {
        "text": "밥 위에 얹어 바로 낸다."
      }
    ],
    "tags": [
      "kids",
      "night"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛",
        "샐러드머신 1·4(5)번 콘"
      ],
      "heat": "채소: 중불 바포 → 약불 4분 / 닭: 중강불"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/09/honey-garlic-chicken-stir-fry.html"
    },
    "skills": []
  },
  {
    "id": "sm-sirloin-steak-portobello",
    "title": "등심 스테이크 & 포토벨로 소스",
    "emoji": "🥩",
    "cuisine": "양식",
    "category": "메인",
    "time": 30,
    "level": "보통",
    "servings": 4,
    "desc": "기름 없이 굽는 등심 · 디종 버섯 팬소스",
    "ingredients": [
      {
        "name": "등심(서로인)",
        "amount": 454,
        "unit": "g",
        "note": "1lb, 뼈 없는 것, 기름 제거 후 4등분"
      },
      {
        "name": "말린 타임",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "후추",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "포토벨로 버섯",
        "amount": 227,
        "unit": "g",
        "note": "8oz, 2.5cm 크기"
      },
      {
        "name": "적양파",
        "amount": 1,
        "unit": "개",
        "note": "큰 것"
      },
      {
        "name": "무염 소고기육수",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵"
      },
      {
        "name": "디종 머스터드",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "우스터소스",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "고기의 기름을 떼고 4조각으로 잘라 양면에 타임·후추를 뿌린다."
      },
      {
        "text": "팬을 중강불로 달군 뒤 고기를 한 면 4~6분씩 원하는 굽기로 굽는다.",
        "timer": 6
      },
      {
        "text": "다른 면도 4~6분 굽고 접시에 옮겨 덮어 둔다.",
        "timer": 6
      },
      {
        "text": "같은 팬에 버섯·양파를 넣고 중불에서 1~2분, 양파가 살짝 아삭할 때까지 볶는다.",
        "timer": 2
      },
      {
        "text": "육수·디종·우스터를 넣고 5~6분, 버섯이 부드럽고 국물이 반으로 줄 때까지 졸인다.",
        "timer": 6
      },
      {
        "text": "소스를 스테이크 위에 끼얹는다."
      }
    ],
    "tip": "원문 조리법은 9쿼트 브레이저를 언급하지만 권장 팬은 11인치 스킬렛이다.",
    "tags": [
      "night"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "중강불 4~6분씩 → 중불 소스 1~2분 + 5~6분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/02/sirloin-steak-with-portobello-mushrooms.html"
    },
    "skills": []
  },
  {
    "id": "sm-butternut-squash-soup",
    "title": "단호박(버터넛) 수프",
    "emoji": "🎃",
    "cuisine": "양식",
    "category": "수프",
    "time": 50,
    "level": "쉬움",
    "servings": 4,
    "desc": "베이컨 토핑 · 생강 향 · 블렌더로 곱게",
    "ingredients": [
      {
        "name": "베이컨",
        "amount": 5,
        "unit": "줄",
        "note": "5~6줄, 다짐"
      },
      {
        "name": "양파",
        "amount": 0.25,
        "unit": "개",
        "note": "2번 콘"
      },
      {
        "name": "셀러리",
        "amount": 2,
        "unit": "대",
        "note": "2~3대, 섬유 제거, 2번 콘"
      },
      {
        "name": "생강",
        "amount": 1,
        "unit": "큰술",
        "note": "1번 콘"
      },
      {
        "name": "마늘",
        "amount": 1,
        "unit": "쪽",
        "note": "1번 콘"
      },
      {
        "name": "버터넛 스쿼시",
        "amount": 1,
        "unit": "개",
        "note": "큰 것, 2번 콘 · 단호박 대체 가능"
      },
      {
        "name": "닭육수",
        "amount": 1,
        "unit": "팩",
        "note": "원문 1 box"
      },
      {
        "name": "꿀",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "생크림",
        "amount": 60,
        "unit": "ml",
        "note": "1/4~1/2컵"
      },
      {
        "name": "넛맥",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "베이컨을 바삭하게 볶아 꺼내 둔다."
      },
      {
        "text": "같은 팬에 양파·셀러리·생강·마늘을 넣고 양파가 투명하고 향이 날 때까지 볶는다."
      },
      {
        "text": "육수를 붓고 채 썬 스쿼시를 넣는다. 뚜껑 덮고 중불, 바포밸브가 울리면 약불로 20~30분 부드러워질 때까지.",
        "timer": 30
      },
      {
        "text": "꿀·생크림·넛맥·소금·후추를 넣고 블렌더로 곱게 간다."
      },
      {
        "text": "그릇에 담고 베이컨을 올린다."
      }
    ],
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "4쿼트 또는 5쿼트 로스터(스톡팟)",
        "샐러드머신 1·2번 콘"
      ],
      "heat": "중불 바포 울리면 → 약불 20~30분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2016/11/butternut-squash-soup.html"
    },
    "skills": []
  },
  {
    "id": "sm-broccoli-cheese-soup",
    "title": "브로콜리 치즈 수프",
    "emoji": "🥦",
    "cuisine": "양식",
    "category": "수프",
    "time": 30,
    "level": "쉬움",
    "servings": 6,
    "desc": "크림치즈로 부드럽게 · 체다 토핑",
    "ingredients": [
      {
        "name": "브로콜리",
        "amount": 2160,
        "unit": "ml",
        "note": "9컵, 3번 콘"
      },
      {
        "name": "소금",
        "amount": 0.375,
        "unit": "작은술",
        "note": "3/8작은술"
      },
      {
        "name": "후추",
        "amount": 0.375,
        "unit": "작은술",
        "note": "3/8작은술"
      },
      {
        "name": "마늘가루",
        "amount": 0.375,
        "unit": "작은술",
        "note": "3/8작은술"
      },
      {
        "name": "닭육수",
        "amount": 1440,
        "unit": "ml",
        "note": "6컵"
      },
      {
        "name": "뉴샤텔 크림치즈",
        "amount": 227,
        "unit": "g",
        "note": "8oz"
      },
      {
        "name": "체다치즈",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵, 1번 콘"
      }
    ],
    "steps": [
      {
        "text": "로스터에 닭육수·브로콜리·마늘가루·소금·후추를 넣고 뚜껑 덮어 중불."
      },
      {
        "text": "바포밸브가 울리면 약불로 약 15분.",
        "timer": 15
      },
      {
        "text": "따뜻한 수프 몇 컵을 크림치즈와 함께 블렌더에 곱게 간다."
      },
      {
        "text": "다시 팬에 부어 섞고, 한 그릇당 체다치즈 1큰술을 올린다."
      }
    ],
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "7쿼트 로스터(스톡팟)",
        "샐러드머신 1·3번 콘"
      ],
      "heat": "중불 바포 울리면 → 약불 15분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2019/04/broccoli-cheese-soup.html"
    },
    "skills": []
  },
  {
    "id": "sm-butternut-squash-pasta",
    "title": "단호박 스냅피 스파게티",
    "emoji": "🍝",
    "cuisine": "양식",
    "category": "면",
    "time": 35,
    "level": "쉬움",
    "servings": 4,
    "desc": "무수분 스쿼시 소스 · 세이지 · 파르메산",
    "ingredients": [
      {
        "name": "통밀 스파게티",
        "amount": 227,
        "unit": "g",
        "note": "8oz"
      },
      {
        "name": "버터넛 스쿼시",
        "amount": 720,
        "unit": "ml",
        "note": "3컵, 3번 콘"
      },
      {
        "name": "저염 채소육수",
        "amount": 240,
        "unit": "ml",
        "note": "1컵"
      },
      {
        "name": "양파",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵, 3번 콘"
      },
      {
        "name": "마늘",
        "amount": 2,
        "unit": "쪽",
        "note": "1번 콘"
      },
      {
        "name": "소금",
        "amount": 0.25,
        "unit": "작은술"
      },
      {
        "name": "후추",
        "amount": 0.25,
        "unit": "작은술"
      },
      {
        "name": "스냅피",
        "amount": 480,
        "unit": "ml",
        "note": "2컵, 손질해 반 자름"
      },
      {
        "name": "생 세이지",
        "amount": 2,
        "unit": "큰술",
        "note": "다짐"
      },
      {
        "name": "파르메산",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵, 1번 콘"
      }
    ],
    "steps": [
      {
        "text": "스파게티는 포장 표기대로 소금 없이 삶아 건져 둔다."
      },
      {
        "text": "스킬렛에 스쿼시·육수·양파·마늘·소금·후추를 섞고 뚜껑 덮어 중불."
      },
      {
        "text": "바포밸브가 울리면 약불로 약 5분.",
        "timer": 5
      },
      {
        "text": "뚜껑을 열고 스냅피를 넣는다. 뚜껑을 살짝 열어 덮고 중불로 7~10분, 스쿼시가 무르고 국물이 거의 졸 때까지.",
        "timer": 10
      },
      {
        "text": "세이지를 섞어 파스타 위에 올리고 파르메산을 뿌린다."
      }
    ],
    "tags": [],
    "sm": {
      "pans": [
        "11인치 스킬렛",
        "7쿼트 로스터(파스타 삶기)",
        "샐러드머신 1·3번 콘"
      ],
      "heat": "중불 바포 → 약불 5분 → 뚜껑 살짝 열고 중불 7~10분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/02/butternut-squash-pasta.html"
    },
    "skills": []
  },
  {
    "id": "sm-berry-crisp",
    "title": "베리 크리스프",
    "emoji": "🫐",
    "cuisine": "양식",
    "category": "디저트",
    "time": 35,
    "level": "쉬움",
    "servings": 4,
    "desc": "오븐 없이 스킬렛으로 · 오트 크럼블",
    "ingredients": [
      {
        "name": "생 베리",
        "amount": 960,
        "unit": "ml",
        "note": "4컵(원문은 블랙베리)"
      },
      {
        "name": "레몬즙",
        "amount": 4,
        "unit": "작은술"
      },
      {
        "name": "애로루트 가루",
        "amount": 4,
        "unit": "큰술",
        "note": "또는 타피오카 가루"
      },
      {
        "name": "시나몬 가루",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "넛맥 가루",
        "amount": 2,
        "unit": "꼬집"
      },
      {
        "name": "코코넛 가루",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵, 토핑"
      },
      {
        "name": "오트밀",
        "amount": 240,
        "unit": "ml",
        "note": "1컵, 토핑"
      },
      {
        "name": "코코넛오일",
        "amount": 4,
        "unit": "큰술",
        "note": "실온, 토핑"
      },
      {
        "name": "물",
        "amount": 2,
        "unit": "큰술",
        "note": "토핑"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술",
        "note": "토핑"
      },
      {
        "name": "베이킹파우더",
        "amount": 1,
        "unit": "작은술",
        "note": "토핑"
      },
      {
        "name": "코코넛 설탕",
        "amount": 4,
        "unit": "큰술",
        "note": "또는 몽크프루트, 토핑"
      },
      {
        "name": "아몬드",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵, 다짐, 토핑"
      }
    ],
    "steps": [
      {
        "text": "베리에 레몬즙·애로루트·시나몬·넛맥을 버무린다."
      },
      {
        "text": "토핑 재료를 모두 섞어 보슬보슬하게 만든다."
      },
      {
        "text": "베리를 스킬렛 바닥에 고르게 펴고 토핑을 덮는다."
      },
      {
        "text": "뚜껑 덮고 중불. 바포밸브가 꾸준히 울리면 약불로 20분.",
        "timer": 20
      },
      {
        "text": "불을 끄고 5분 뜸 들인 뒤 따뜻하게 또는 식혀서 낸다.",
        "timer": 5
      }
    ],
    "tip": "마지막에 브로일러로 5~8분 구우면 토핑이 더 바삭하다. 저지방 바닐라 요거트를 곁들여도 좋다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "10인치 고메 스킬렛"
      ],
      "heat": "중불 바포 울리면 → 약불 20분 → 불 끄고 5분"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2019/11/berry-crisp.html"
    },
    "skills": []
  },
  {
    "id": "sm-skillet-beer-bread",
    "title": "스킬렛 맥주빵",
    "emoji": "🍞",
    "cuisine": "양식",
    "category": "베이킹",
    "time": 45,
    "level": "쉬움",
    "servings": 8,
    "desc": "이스트·발효 없이 · 뚜껑 덮고 중약불 굽기",
    "ingredients": [
      {
        "name": "중력분",
        "amount": 720,
        "unit": "ml",
        "note": "3컵"
      },
      {
        "name": "베이킹파우더",
        "amount": 3,
        "unit": "작은술"
      },
      {
        "name": "소금",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "설탕",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "맥주",
        "amount": 355,
        "unit": "ml",
        "note": "12oz 1캔"
      },
      {
        "name": "버터",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵(약 57g)"
      }
    ],
    "steps": [
      {
        "text": "스킬렛을 중약불로 예열한다."
      },
      {
        "text": "가루 재료를 볼에 섞고 맥주를 부어 끈적한 반죽이 될 때까지 섞는다."
      },
      {
        "text": "팬에 버터를 녹여 바닥을 코팅하고 남은 버터는 작은 그릇에 따라 둔다."
      },
      {
        "text": "반죽을 팬에 붓고 남은 버터를 뿌린다."
      },
      {
        "text": "뚜껑 덮고 중약불에서 30~35분, 속까지 익을 때까지 굽는다. 바포밸브가 울리면 불이 센 것.",
        "timer": 35
      }
    ],
    "tip": "반죽을 구울 때는 바포밸브가 절대 울리면 안 된다(진짜 중약불 유지).",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "중약불 30~35분 (바포 울리지 않게)"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2018/07/peggys-quick-beer-bread.html"
    },
    "skills": []
  },
  {
    "id": "sm-electric-skillet-carrot-cake",
    "title": "전기 스킬렛 당근 케이크",
    "emoji": "🥕",
    "cuisine": "양식",
    "category": "베이킹",
    "time": 120,
    "level": "보통",
    "servings": 12,
    "desc": "오일코어 스킬렛 121℃ 굽기 · 크림치즈 프로스팅",
    "ingredients": [
      {
        "name": "사과",
        "amount": 300,
        "unit": "ml",
        "note": "1과 1/4컵(약 2개), 1번 콘"
      },
      {
        "name": "설탕",
        "amount": 480,
        "unit": "ml",
        "note": "2컵"
      },
      {
        "name": "달걀",
        "amount": 3,
        "unit": "개",
        "note": "실온"
      },
      {
        "name": "통밀가루",
        "amount": 480,
        "unit": "ml",
        "note": "2컵"
      },
      {
        "name": "베이킹소다",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "베이킹파우더",
        "amount": 1.5,
        "unit": "작은술"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "시나몬",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "당근",
        "amount": 480,
        "unit": "ml",
        "note": "2컵(약 3개), 1번 콘"
      },
      {
        "name": "가당 코코넛채",
        "amount": 240,
        "unit": "ml",
        "note": "1컵"
      },
      {
        "name": "호두",
        "amount": 240,
        "unit": "ml",
        "note": "1컵, 2번 콘"
      },
      {
        "name": "바닐라 익스트랙",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "크러시드 파인애플",
        "amount": 240,
        "unit": "ml",
        "note": "1컵, 즙째"
      },
      {
        "name": "코코넛오일",
        "amount": null,
        "unit": "",
        "note": "팬 코팅용 약간"
      },
      {
        "name": "버터(프로스팅)",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵(약 113g), 실온"
      },
      {
        "name": "뉴샤텔 크림치즈",
        "amount": 227,
        "unit": "g",
        "note": "8oz"
      },
      {
        "name": "슈가파우더",
        "amount": 454,
        "unit": "g",
        "note": "1lb"
      },
      {
        "name": "바닐라(프로스팅)",
        "amount": null,
        "unit": "",
        "note": "원문 분량 미기재"
      },
      {
        "name": "구운 피칸·코코넛채",
        "amount": null,
        "unit": "",
        "note": "토핑 적당량"
      }
    ],
    "steps": [
      {
        "text": "전기 스킬렛을 82℃(180°F)로 예열한다."
      },
      {
        "text": "볼1(사과·설탕·달걀)을 섞고 볼2(가루류), 볼3(당근·코코넛·호두·바닐라·파인애플) 순으로 더한다."
      },
      {
        "text": "팬에 코코넛오일을 얇게 바르고 반죽을 부어 뚜껑을 덮는다."
      },
      {
        "text": "121℃(250°F)로 올려 30~40분, 윗면이 젖어 있지 않고 눌러 탄력이 있을 때까지 굽는다.",
        "timer": 40
      },
      {
        "text": "뒤집어 꺼내 식힌다."
      },
      {
        "text": "버터·크림치즈를 부드럽게 휘핑하고 바닐라·슈가파우더를 넣어 매끈하게 만든다."
      },
      {
        "text": "식은 케이크에 바르고 피칸·코코넛을 뿌린 뒤 1시간 냉장한다.",
        "timer": 60
      }
    ],
    "tip": "케이크·반죽류는 바포밸브가 울리면 안 된다. 오븐이면 177℃(350°F) 35~40분.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "12인치 전기 오일코어 스킬렛",
        "샐러드머신 1·2번 콘"
      ],
      "heat": "82℃ 예열 → 121℃ 30~40분 (바포 울리지 않게)"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2019/04/to-die-for-carrot-cake.html"
    },
    "skills": []
  },
  {
    "id": "sm-blueberry-cheesecake-french-toast",
    "title": "블루베리 치즈케이크 프렌치토스트",
    "emoji": "🫐",
    "cuisine": "양식",
    "category": "브런치",
    "time": 60,
    "level": "쉬움",
    "servings": 8,
    "desc": "전날 밤 재워 두고 · 전기 스킬렛 121℃ 베이크",
    "ingredients": [
      {
        "name": "하루 지난 바게트",
        "amount": 1,
        "unit": "개",
        "note": "깍둑썰기"
      },
      {
        "name": "크림치즈",
        "amount": 1,
        "unit": "팩"
      },
      {
        "name": "설탕",
        "amount": 80,
        "unit": "ml",
        "note": "1/3컵"
      },
      {
        "name": "냉동 블루베리",
        "amount": 360,
        "unit": "ml",
        "note": "1과 1/2컵, 언 채로"
      },
      {
        "name": "밀가루",
        "amount": null,
        "unit": "",
        "note": "블루베리 버무림용 약간"
      },
      {
        "name": "달걀",
        "amount": 8,
        "unit": "개",
        "note": "큰 것"
      },
      {
        "name": "우유",
        "amount": 360,
        "unit": "ml",
        "note": "1과 1/2컵"
      },
      {
        "name": "바닐라 익스트랙",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "식용유 스프레이",
        "amount": null,
        "unit": "",
        "note": "팬 코팅용"
      }
    ],
    "steps": [
      {
        "text": "전기 스킬렛에 스프레이를 뿌리고 빵 절반을 깐다."
      },
      {
        "text": "크림치즈·설탕·바닐라를 휘핑해 작은 숟가락으로 빵 위에 떨어뜨린다."
      },
      {
        "text": "밀가루를 살짝 묻힌 블루베리를 올리고 남은 빵으로 덮는다."
      },
      {
        "text": "달걀·우유를 섞어 붓고 주걱으로 눌러 스며들게 한 뒤 덮어서 밤새 냉장한다."
      },
      {
        "text": "다음 날 121℃(250°F, 중약불)로 맞추고 뚜껑 덮어 45~50분 굽는다.",
        "timer": 50
      }
    ],
    "tip": "굽는 동안 바포밸브가 울리면 안 된다. 오븐이면 177℃(350°F) 45~50분.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "12인치 전기 오일코어 스킬렛"
      ],
      "heat": "121℃(중약) 45~50분 (바포 울리지 않게)"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/05/blueberry-cheesecake-french-toast.html"
    },
    "skills": []
  },
  {
    "id": "sm-farmhouse-hash-eggs",
    "title": "팜하우스 해시 & 에그",
    "emoji": "🍳",
    "cuisine": "양식",
    "category": "브런치",
    "time": 40,
    "level": "보통",
    "servings": 6,
    "desc": "머신으로 썬 감자·채소 · 소시지 · 달걀 6개",
    "ingredients": [
      {
        "name": "버터",
        "amount": 1,
        "unit": "큰술"
      },
      {
        "name": "양파",
        "amount": 0.5,
        "unit": "개",
        "note": "중간 크기, 2번 콘"
      },
      {
        "name": "당근",
        "amount": 1,
        "unit": "개",
        "note": "2번 콘"
      },
      {
        "name": "셀러리",
        "amount": 2,
        "unit": "대",
        "note": "2번 콘"
      },
      {
        "name": "붉은 껍질 감자",
        "amount": 2,
        "unit": "개",
        "note": "큰 것, 3번 콘"
      },
      {
        "name": "이탈리안 소시지",
        "amount": 227,
        "unit": "g",
        "note": "1/2lb, 껍질 제거"
      },
      {
        "name": "파프리카가루",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "다진 마늘",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "레드페퍼 플레이크",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "소금",
        "amount": 0.5,
        "unit": "작은술",
        "note": "코셔 소금"
      },
      {
        "name": "달걀",
        "amount": 6,
        "unit": "개",
        "note": "큰 것"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      }
    ],
    "steps": [
      {
        "text": "스킬렛에 버터·양파·당근·셀러리·감자·파프리카가루·마늘·페퍼 플레이크·소금을 넣는다."
      },
      {
        "text": "뚜껑 덮고 중불, 바포밸브가 울리면 약불로 감자·당근이 부드러울 때까지 약 15분.",
        "timer": 15
      },
      {
        "text": "그동안 3쿼트 소스팬에 물 1.3cm(1/2인치)를 붓고 바스켓에 소시지를 담아 중강불에서 부숴 가며 익힌다."
      },
      {
        "text": "소시지를 스킬렛에 넣고 섞은 뒤 6군데 홈을 내 달걀을 하나씩 깨 넣는다."
      },
      {
        "text": "뚜껑 덮고 흰자가 익을 때까지 익힌 뒤 소금·후추로 마무리한다."
      }
    ],
    "tags": [],
    "sm": {
      "pans": [
        "11인치 스킬렛",
        "3쿼트 소스팬+바스켓",
        "샐러드머신 2·3번 콘"
      ],
      "heat": "중불 바포 울리면 → 약불 15분 → 달걀 넣고 뚜껑"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/05/farmhouse-hash-with-poached-eggs.html"
    },
    "skills": [
      "egg"
    ]
  },
  {
    "id": "sm-bacon-spinach-frittata",
    "title": "베이컨 버섯 시금치 프리타타",
    "emoji": "🥚",
    "cuisine": "양식",
    "category": "브런치",
    "time": 35,
    "level": "쉬움",
    "servings": 4,
    "desc": "허브 달걀물 · 오븐 없이 뚜껑으로 부풀리기",
    "ingredients": [
      {
        "name": "달걀",
        "amount": 6,
        "unit": "개",
        "note": "큰 것"
      },
      {
        "name": "우유",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵"
      },
      {
        "name": "말린 바질",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "말린 오레가노",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "말린 타임",
        "amount": 0.5,
        "unit": "작은술"
      },
      {
        "name": "핫소스",
        "amount": null,
        "unit": "",
        "note": "약간"
      },
      {
        "name": "소금·후추",
        "amount": null,
        "unit": "",
        "note": "적당량"
      },
      {
        "name": "베이컨",
        "amount": 4,
        "unit": "줄",
        "note": "깍둑"
      },
      {
        "name": "마늘",
        "amount": 2,
        "unit": "쪽",
        "note": "다짐"
      },
      {
        "name": "양송이(크레미니)",
        "amount": 227,
        "unit": "g",
        "note": "8oz, 얇게"
      },
      {
        "name": "어린 시금치",
        "amount": 480,
        "unit": "ml",
        "note": "2컵"
      },
      {
        "name": "로마 토마토",
        "amount": 1,
        "unit": "개",
        "note": "깍둑"
      }
    ],
    "steps": [
      {
        "text": "달걀·우유·허브·핫소스·소금·후추를 섞어 둔다."
      },
      {
        "text": "스킬렛을 중불로 달궈 베이컨을 6~8분 바삭하게 굽고 기름을 따라낸 뒤 꺼내 부순다.",
        "timer": 8
      },
      {
        "text": "마늘·버섯을 볶고 시금치·토마토를 넣는다."
      },
      {
        "text": "달걀물을 붓고 베이컨을 뿌린다."
      },
      {
        "text": "뚜껑 덮고 중불, 바포밸브가 울리면 약불로 가운데가 단단해질 때까지 익힌다."
      }
    ],
    "tip": "더 담백하게 하려면 베이컨을 뺀다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "11인치 스킬렛"
      ],
      "heat": "베이컨 중불 6~8분 → 뚜껑 중불 바포 → 약불(가운데 익을 때까지)"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/05/bacon-mushroom-spinach-frittata.html"
    },
    "skills": []
  },
  {
    "id": "sm-tart-apple-coleslaw",
    "title": "그린애플 코울슬로",
    "emoji": "🍏",
    "cuisine": "양식",
    "category": "샐러드",
    "time": 70,
    "level": "쉬움",
    "servings": 4,
    "desc": "샐러드머신 2번 콘 · 마요 없이 꿀레몬",
    "ingredients": [
      {
        "name": "그린애플(그래니스미스)",
        "amount": 1,
        "unit": "개",
        "note": "2번 콘"
      },
      {
        "name": "셀러리",
        "amount": 1,
        "unit": "대",
        "note": "2번 콘"
      },
      {
        "name": "청피망",
        "amount": 1,
        "unit": "개",
        "note": "중간 크기, 깍둑"
      },
      {
        "name": "올리브유",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "레몬즙",
        "amount": 1,
        "unit": "개분"
      },
      {
        "name": "꿀",
        "amount": 2,
        "unit": "큰술"
      },
      {
        "name": "셀러리씨",
        "amount": 1,
        "unit": "작은술"
      },
      {
        "name": "후추",
        "amount": null,
        "unit": "",
        "note": "갓 간 것 적당량"
      },
      {
        "name": "아몬드 슬라이스",
        "amount": null,
        "unit": "",
        "note": "선택"
      }
    ],
    "steps": [
      {
        "text": "샐러드머신 2번 콘으로 사과와 셀러리를 볼에 바로 썬다."
      },
      {
        "text": "피망과 나머지 재료를 모두 넣고 잘 버무린다."
      },
      {
        "text": "1시간 이상 차게 두었다가 낸다.",
        "timer": 60
      }
    ],
    "tags": [],
    "sm": {
      "pans": [
        "샐러드머신 2번 콘",
        "1.5쿼트 인슐레이티드 볼"
      ],
      "heat": "가열 없음 · 냉장 1시간"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2018/09/tart-apple-coleslaw.html"
    },
    "skills": []
  },
  {
    "id": "sm-broccoli-apple-salad",
    "title": "브로콜리 사과 샐러드",
    "emoji": "🥗",
    "cuisine": "양식",
    "category": "샐러드",
    "time": 15,
    "level": "쉬움",
    "servings": 6,
    "desc": "2번·3번 콘으로 착착 · 요거트 꿀 드레싱",
    "ingredients": [
      {
        "name": "브로콜리",
        "amount": 960,
        "unit": "ml",
        "note": "4컵(약 2송이), 줄기 2번·송이 3번 콘"
      },
      {
        "name": "갈라 사과",
        "amount": 2,
        "unit": "개",
        "note": "작은 것, 3번 콘"
      },
      {
        "name": "호두",
        "amount": 240,
        "unit": "ml",
        "note": "1컵, 2번 콘"
      },
      {
        "name": "당근",
        "amount": 240,
        "unit": "ml",
        "note": "1컵(약 1개), 2번 콘"
      },
      {
        "name": "골든 건포도 또는 건크랜베리",
        "amount": 120,
        "unit": "ml",
        "note": "1/2컵"
      },
      {
        "name": "적양파",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵(1/4개), 2번 콘"
      },
      {
        "name": "플레인 그릭요거트",
        "amount": 180,
        "unit": "ml",
        "note": "3/4컵, 드레싱"
      },
      {
        "name": "마요네즈",
        "amount": 80,
        "unit": "ml",
        "note": "1/3컵, 드레싱"
      },
      {
        "name": "사과식초",
        "amount": 1.5,
        "unit": "큰술",
        "note": "드레싱"
      },
      {
        "name": "꿀 또는 아가베",
        "amount": 3,
        "unit": "큰술",
        "note": "드레싱"
      },
      {
        "name": "소금",
        "amount": 0.25,
        "unit": "작은술",
        "note": "드레싱, 기호껏 추가"
      }
    ],
    "steps": [
      {
        "text": "드레싱 재료를 섞어 쓰기 전까지 냉장한다."
      },
      {
        "text": "볼 위에서 2번 콘으로 호두·브로콜리 줄기·당근·양파를 썬다."
      },
      {
        "text": "3번 콘으로 바꿔 브로콜리 송이·사과를 썰고 건포도를 넣는다."
      },
      {
        "text": "드레싱을 붓고 고루 버무린다."
      }
    ],
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "샐러드머신 2·3번 콘",
        "3.5쿼트 인슐레이티드 볼"
      ],
      "heat": "가열 없음"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2019/04/broccoli-apple-salad.html"
    },
    "skills": []
  },
  {
    "id": "sm-honey-lime-fruit-salad",
    "title": "허니라임 무지개 과일샐러드",
    "emoji": "🍓",
    "cuisine": "양식",
    "category": "디저트",
    "time": 20,
    "level": "쉬움",
    "servings": 8,
    "desc": "딸기 3번·바나나 4번 콘 · 꿀라임 드레싱",
    "ingredients": [
      {
        "name": "딸기",
        "amount": 454,
        "unit": "g",
        "note": "1lb, 3번 콘"
      },
      {
        "name": "파인애플",
        "amount": 454,
        "unit": "g",
        "note": "1lb, 깍둑"
      },
      {
        "name": "블루베리",
        "amount": 340,
        "unit": "g",
        "note": "12oz"
      },
      {
        "name": "적포도",
        "amount": 340,
        "unit": "g",
        "note": "12oz, 반 갈라"
      },
      {
        "name": "키위",
        "amount": 4,
        "unit": "개",
        "note": "껍질 벗겨 깍둑"
      },
      {
        "name": "만다린 통조림",
        "amount": 425,
        "unit": "g",
        "note": "15oz 1캔, 물기 빼 반 자름"
      },
      {
        "name": "바나나",
        "amount": 2,
        "unit": "개",
        "note": "잘 익은 것, 4번 콘"
      },
      {
        "name": "꿀",
        "amount": 60,
        "unit": "ml",
        "note": "1/4컵"
      },
      {
        "name": "라임 제스트",
        "amount": 2,
        "unit": "작은술",
        "note": "라임 2개분, 1번 콘"
      },
      {
        "name": "라임즙",
        "amount": 1,
        "unit": "큰술"
      }
    ],
    "steps": [
      {
        "text": "과일을 모두 볼에 담는다(딸기는 3번 콘, 바나나는 4번 콘으로 썬다)."
      },
      {
        "text": "꿀·라임 제스트·라임즙을 섞는다."
      },
      {
        "text": "먹기 직전에 드레싱을 붓고 버무린다. 잠시 두면 즙이 고이니 담기 전에 한 번 더 섞는다."
      }
    ],
    "tip": "바나나를 얼려서 4번 콘에 돌리면 단면이 깔끔하다.",
    "tags": [
      "kids"
    ],
    "sm": {
      "pans": [
        "샐러드머신 1·3·4번 콘",
        "3.5쿼트 콜드볼"
      ],
      "heat": "가열 없음"
    },
    "source": {
      "title": "블로그 참고 레시피 (샐러드마스터 딜러 레시피 블로그)",
      "url": "https://dylsaladmaster.blogspot.com/2017/05/honey-lime-rainbow-salad.html"
    },
    "skills": []
  }
];

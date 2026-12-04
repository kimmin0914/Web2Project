const techniques = [
    {
        id: 'zero-shot',
        label: '지시만으로 요청하기',
        title: 'Zero-Shot Prompting',
        description: '예시 없이 지시만으로 작업을 요청합니다. 원하는 결과가 분명한 분류나 요약에 활용할 수 있습니다.',
        example: {
            role: '영화 리뷰 분류 담당자',
            task: '다음 영화 리뷰의 감정을 분류해 주세요. “전개가 느려서 끝까지 보기 어려웠어요.”',
            format: '긍정 또는 부정 중 한 단어',
        },
    },
    {
        id: 'few-shot',
        label: '예시를 넣어 요청하기',
        title: 'Few-Shot Prompting',
        description: '입력과 출력의 예시를 몇 개 주고, 새 입력에도 같은 기준과 형식을 적용하도록 요청합니다.',
        example: {
            role: '고객 리뷰 분류 담당자',
            task: '아래 예시와 같은 기준으로 마지막 리뷰를 분류해 주세요.\n“배송이 빨라요” → 긍정\n“포장이 찢어졌어요” → 부정\n“설명이 친절해요” → ?',
            format: '예시처럼 리뷰와 분류 결과를 한 줄에 표시',
        },
    },
    {
        id: 'role-prompting',
        label: 'AI의 역할 정하기',
        title: 'Role Prompting',
        description: '모델에게 역할을 지정해 응답의 관점, 말투, 설명 수준을 정합니다.',
        example: {
            role: '박물관 해설사',
            task: '초등학생에게 첨성대가 무엇인지 쉬운 말로 알려 주세요.',
            format: '짧은 문장 세 개',
        },
    },
    {
        id: 'output-formatting',
        label: '답변 형식 정하기',
        title: 'Output Formatting',
        description: 'Markdown 표나 JSON처럼 원하는 출력 형식과 포함할 항목을 미리 정합니다.',
        example: {
            role: '도서 안내 담당자',
            task: '두 책을 비교해 주세요.\n별을 읽는 밤 · 천문학 입문 · 3시간\n도시의 작은 숲 · 도시 생태 · 2시간',
            format: '제목·주제·예상 독서 시간 열이 있는 Markdown 표',
        },
    },
    {
        id: 'context-delimiters',
        label: '맥락과 요청 구분하기',
        title: 'Context and Delimiters',
        description: 'AI가 알아야 할 배경과 수행할 지시를 별도 구역에 적습니다. 제목이나 XML 태그로 구분하면 대상과 상황을 함께 전달하기 쉽습니다.',
        example: {
            role: '대학 생활 안내 담당자',
            task: '<맥락>독자는 이번 학기 신입생입니다. 학교 도서관을 처음 방문합니다.</맥락>\n<요청>신입생에게 도서관에서 책을 찾는 일반적인 방법을 알려 주세요.</요청>',
            format: '따라 할 수 있는 순서로 세 문장',
        },
    },
    {
        id: 'constraints-and-criteria',
        label: '조건과 완료 기준 정하기',
        title: 'Constraints and Success Criteria',
        description: '시간, 비용처럼 지켜야 할 범위와 결과에 꼭 들어갈 내용을 알려 줍니다. 답변을 받은 뒤 조건을 충족했는지 판단할 수 있습니다.',
        example: {
            role: '프로그래밍 학습 코치',
            task: 'C언어 입문자를 위한 5일 학습 계획을 만들어 주세요. 하루 25분 이내로 구성하고, 매일 실행할 연습 문제를 하나씩 넣어 주세요. 5일 차에는 새 개념 없이 복습해 주세요.',
            format: '날짜, 목표, 소요 시간, 연습 문제가 있는 표',
        },
    },
    {
        id: 'source-grounding',
        label: '제공한 자료를 근거로 답하기',
        title: 'Grounded Prompting',
        description: '답변에 사용할 자료를 주고 관련 구절을 근거로 표시하도록 요청합니다. 자료에 없는 내용은 확인할 수 없다고 말할 기준도 정합니다.',
        example: {
            role: '과제 안내 담당자',
            task: '아래 안내만 근거로 제출 기한과 파일 용량 제한을 알려 주세요. 근거가 없으면 “안내에 없음”으로 표시해 주세요.\n[과제 안내] 금요일 오후 6시까지 PDF 파일을 제출하세요.',
            format: '항목별 답변과 근거 문장을 각각 한 줄로 표시',
        },
    },
    {
        id: 'prompt-chaining',
        label: '작업을 여러 요청으로 나누기',
        title: 'Prompt Chaining',
        description: '복잡한 일을 여러 요청으로 나누고 앞 단계의 결과를 다음 요청의 입력으로 씁니다. 중간 결과를 확인하고 방향을 고치기 좋습니다.',
        example: {
            role: '발표 구성 도우미',
            task: '지금은 동아리 소개 발표의 슬라이드 제목 세 개만 제안해 주세요. 제가 제목을 검토한 뒤 다음 요청에서 확정한 제목을 바탕으로 발표 대본을 부탁하겠습니다.',
            format: '제목만 번호를 붙여 세 줄로 표시',
        },
    },
    {
        id: 'iterative-refinement',
        label: '초안을 검토하고 고치기',
        title: 'Iterative Refinement',
        description: '기존 초안과 점검 기준을 함께 주고 빠진 점이나 어긋난 부분을 찾아 수정하도록 요청합니다. 기준이 분명한 안내문이나 요약을 다듬을 때 유용합니다.',
        example: {
            role: '행사 안내문 편집자',
            task: '초안 “금요일에 모여요.”를 점검해 주세요. 행사 시간은 금요일 오후 3시이고 장소는 학생회관 201호입니다. 시간과 장소가 빠졌는지 확인한 뒤 한 문장으로 고쳐 주세요.',
            format: '빠진 정보 목록과 수정 문장',
        },
    },
];

export default techniques;

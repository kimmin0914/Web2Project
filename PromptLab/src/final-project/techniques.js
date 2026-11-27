const techniques = [
    {
        id: 'zero-shot',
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
        title: 'Output Formatting',
        description: 'Markdown 표나 JSON처럼 원하는 출력 형식과 포함할 항목을 미리 정합니다.',
        example: {
            role: '도서 안내 담당자',
            task: '두 책을 비교해 주세요.\n별을 읽는 밤 · 천문학 입문 · 3시간\n도시의 작은 숲 · 도시 생태 · 2시간',
            format: '제목·주제·예상 독서 시간 열이 있는 Markdown 표',
        },
    },
    {
        id: 'chain-of-thought',
        title: 'Chain-of-Thought',
        description: '복잡한 문제를 작은 단계로 나눠 접근하는 기법입니다. 예시처럼 결과를 검토할 수 있는 풀이를 함께 요청할 수 있습니다.',
        example: {
            role: '수학 튜터',
            task: '세 사람이 27,000원을 똑같이 나눠 내면 한 사람당 얼마인가요?',
            format: '계산식 한 줄과 최종 금액 한 줄',
        },
    },
    {
        id: 'self-consistency',
        title: 'Self-Consistency',
        description: '같은 문제에서 여러 풀이를 얻은 뒤, 반복해서 나온 답을 비교해 하나를 선택합니다.',
        example: {
            role: '수학 풀이 검토자',
            task: '시속 4km로 45분을 걸은 거리를 서로 다른 계산법으로 구하고 답을 비교해 주세요.',
            format: '계산법별 결과와 일치 여부를 짧은 목록으로 정리',
        },
    },
];

export default techniques;

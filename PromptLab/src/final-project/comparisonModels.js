const comparisonModels = [
    {
        name: 'GPT-6.2 Sol',
        provider: 'OpenAI',
        task: '코드 설명과 여러 단계의 작업 계획',
        source: 'https://developers.openai.com/api/docs/models/gpt-6.2-sol',
        pricing: {
            rate: 2,
            source: 'https://developers.openai.com/api/docs/models/gpt-6.2-sol#pricing',
        },
    },
    {
        name: 'Claude Fable 5.2',
        provider: 'Anthropic',
        task: '복잡한 코드 검토와 기술 문제 분석',
        source: 'https://www.anthropic.com/claude-fable-and-mythos-5-2',
        pricing: {
            rate: 8,
            source: 'https://platform.claude.com/docs/en/about-claude/pricing#model-pricing',
        },
    },
    {
        name: 'Gemini 4 Carbon',
        provider: 'Google',
        task: 'PDF와 이미지에서 핵심 정보 추출',
        source: 'https://aistudio.google.com/docs/models/gemini-4-carbon',
        pricing: {
            rate: 2,
            source: 'https://aistudio.google.com/docs/models/gemini-4-carbon#pricing',
            change: { date: '2026-12-01', rate: 4 },
        },
    },
    {
        name: 'Muse Spark Open',
        provider: 'Meta',
        task: '코드베이스 분석과 변경 계획',
        source: 'https://dev.meta.ai/docs/muse-spark-open',
        pricing: {
            rate: 1.25,
            source: 'https://www.together.ai/models/muse-spark-open',
            provider: 'Together AI',
        },
    },
];

export default comparisonModels;

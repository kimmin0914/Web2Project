import promptCategories from './promptCategories.json';

async function requestGemini(path, input, signal) {
    if (process.env.REACT_APP_GITHUB_PAGES === 'true') {
        throw new Error('Gemini 기능은 로컬에서 npm start로 실행한 뒤 사용할 수 있어요. GitHub README에 실행 방법이 있어요.');
    }

    let response;
    try {
        response = await fetch(path, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(input),
            signal,
        });
    } catch (error) {
        if (signal?.aborted) throw error;
        const connectionError = new Error('Prompt Lab 서버에 연결할 수 없어요. 개발 서버가 실행 중인지 확인해 주세요.');
        connectionError.retryable = true;
        throw connectionError;
    }

    const data = await response.json().catch(() => null);
    if (!data && (response.status === 404 || response.ok)) {
        throw new Error('Gemini 요청 경로가 아직 열리지 않았어요. IntelliJ에서 현재 실행을 중지한 뒤 start를 다시 실행해 주세요.');
    }
    if (!response.ok) {
        const error = new Error(data?.error || 'Gemini 요청을 처리할 수 없어요. 잠시 후 다시 시도해 주세요.');
        error.retryable = data?.retryable ?? [429, 502, 503, 504].includes(response.status);
        throw error;
    }

    return data;
}

export default async function requestGeminiSuggestion(draft, { signal, review = false } = {}) {
    const data = await requestGemini(review ? '/api/review' : '/api/prompt', draft, signal);
    if (!data?.draft || !Array.isArray(data.tips)) {
        throw new Error('Gemini 작성 결과의 형식을 확인할 수 없어요. 다시 시도해 주세요.');
    }

    return data;
}

export async function requestDuelAnswer(question, model, signal) {
    const data = await requestGemini('/api/duel', { question, model }, signal);
    if (typeof data?.text !== 'string' || !data.text.trim()) {
        throw new Error('비교할 답변을 받지 못했어요. 다시 시도해 주세요.');
    }

    return data;
}

export async function requestPromptCategory(task, signal) {
    const data = await requestGemini('/api/classify', { task }, signal);
    if (!promptCategories.some(({ id }) => id === data?.category)) {
        throw new Error('AI 분류 결과를 확인할 수 없어요. 다시 시도하거나 분야를 직접 골라 주세요.');
    }
    return data.category;
}

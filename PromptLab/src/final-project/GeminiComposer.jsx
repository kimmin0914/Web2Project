import React, { useEffect, useRef, useState } from 'react';
import { CopyPromptButton, PromptPreview, TokenCalculatorButton, WritingTips } from './shared';
import formatPrompt from './formatPrompt';
import requestGeminiSuggestion from './geminiClient';

export function useGeminiSuggestion() {
    const [request, setRequest] = useState({ status: 'idle' });
    const pending = useRef(null);

    useEffect(() => () => pending.current?.abort(), []);

    function reset() {
        pending.current?.abort();
        pending.current = null;
        setRequest({ status: 'idle' });
    }

    async function generate(draft) {
        if (pending.current || !draft.task.trim()) return;

        const controller = new AbortController();
        pending.current = controller;
        setRequest({ status: 'loading' });

        try {
            const suggestion = await requestGeminiSuggestion(draft, { signal: controller.signal });
            if (!controller.signal.aborted) setRequest({ status: 'ready', suggestion });
        } catch (error) {
            if (!controller.signal.aborted) setRequest({ status: 'error', message: error.message });
        } finally {
            if (pending.current === controller) pending.current = null;
        }
    }

    return { request, generate, reset };
}

export function GeminiAction({ request, canGenerate, onGenerate }) {
    const loading = request.status === 'loading';

    return (
        <div className="pl-builder-ai">
            <p>작업만 입력해도 Gemini가 역할과 출력 형식을 제안합니다.</p>
            <button
                type="button"
                className="pl-button pl-secondary"
                disabled={loading || !canGenerate}
                onClick={onGenerate}
            >
                {loading ? '작성 중…' : 'Gemini로 작성하기'}
            </button>
            <p className="pl-gemini-message" role="status">
                {request.status === 'error' && request.message}
                {request.status === 'ready' && '미리보기에 Gemini 작성안이 표시됐어요.'}
            </p>
        </div>
    );
}

export function GeminiResult({ suggestion, onApplyDraft, onSave, onDismiss, onOpenTokens }) {
    const text = formatPrompt(suggestion.draft);

    return (
        <PromptPreview
            title="Gemini 작성 결과"
            text={text}
            notes={<WritingTips title="어떤 점을 구체화했나요?" tips={suggestion.tips} />}
        >
            <button type="button" className="pl-text-action" onClick={onDismiss}>직접 작성 보기</button>
            <CopyPromptButton text={text} />
            <TokenCalculatorButton text={text} onOpenTokens={onOpenTokens} />
            <button type="button" className="pl-button pl-secondary" onClick={() => onApplyDraft(suggestion.draft)}>
                빌더에 적용
            </button>
            <button type="button" className="pl-button pl-primary" onClick={() => onSave(suggestion.draft)}>
                작성안 저장
            </button>
        </PromptPreview>
    );
}

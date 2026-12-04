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

export function GeminiAction({ request, canGenerate, onGenerate, onShowComparison }) {
    const loading = request.status === 'loading';

    return (
        <div className="pl-builder-ai">
            <p>Gemini가 요청 문장을 다듬고 AI의 역할과 답변 형식을 제안해요.</p>
            <button
                type="button"
                className="pl-button pl-secondary"
                disabled={loading || !canGenerate}
                onClick={onGenerate}
            >
                {loading ? '추천 문장 만드는 중…' : 'Gemini로 문장 다듬기'}
            </button>
            <p className="pl-gemini-message" role="status">
                {request.status === 'error' && request.message}
                {request.status === 'ready' && '비교 결과가 준비됐어요.'}
            </p>
            {request.status === 'ready' && (
                <button type="button" className="pl-button pl-secondary" onClick={onShowComparison}>
                    비교 결과 보기
                </button>
            )}
        </div>
    );
}

export function GeminiResult({ comparisonRef, originalText, suggestion, changedFields, onApplyDraft, onSave, onDismiss, onOpenTokens }) {
    const text = formatPrompt(suggestion.draft);

    return (
        <section className="pl-prompt-comparison" ref={comparisonRef} tabIndex={-1} aria-label="내 초안과 Gemini 추천 문장 비교">
            <p className="pl-comparison-summary">
                {changedFields.length ? (
                    <><strong>바뀐 항목</strong> {changedFields.join(', ')}</>
                ) : '초안과 Gemini 작성안의 내용이 같아요.'}
            </p>
            <PromptPreview title="내 초안" text={originalText} />
            <PromptPreview
                title="Gemini 추천 문장"
                text={text}
                notes={<WritingTips title="어떤 점을 구체화했나요?" tips={suggestion.tips} />}
            >
                <button type="button" className="pl-text-action" onClick={onDismiss}>내 초안 계속 쓰기</button>
                <CopyPromptButton text={text} />
                <TokenCalculatorButton text={text} onOpenTokens={onOpenTokens} />
                <button type="button" className="pl-button pl-secondary" onClick={() => onApplyDraft(suggestion.draft)}>
                    입력칸에 적용
                </button>
                <button type="button" className="pl-button pl-primary" onClick={() => onSave(suggestion.draft)}>
                    추천 문장 저장
                </button>
            </PromptPreview>
        </section>
    );
}

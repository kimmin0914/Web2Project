import React, { useRef } from 'react';
import { CopyPromptButton, Panel, PromptPreview, TokenCalculatorButton } from './shared';
import formatPrompt from './formatPrompt';
import { GeminiAction, GeminiResult } from './GeminiComposer';

const draftFields = [
    { key: 'task', label: '하고 싶은 일', tip: '무엇을 누구에게 설명할지 적어 보세요. 대상과 상황을 넣으면 요청이 더 구체적이에요.' },
    { key: 'role', label: 'AI의 역할', tip: '어떤 관점에서 설명하면 좋을까요? 예를 들어 박물관 해설사로 지정해 보세요.' },
    { key: 'format', label: '답변 형식', tip: '표, 목록, 세 문장처럼 답변의 구조나 분량을 정해 보세요.' },
];

function BuilderForm({ draft, taskInputRef, onDraftChange, onSubmit, children }) {
    function handleChange(event) {
        onDraftChange(event.target.name, event.target.value);
    }

    return (
        <Panel title="요청 내용 입력">
            <form id="prompt-builder" className="pl-form" onSubmit={onSubmit}>
                <div className="pl-field">
                    <label htmlFor="prompt-task">하고 싶은 일</label>
                    <textarea
                        id="prompt-task"
                        name="task"
                        ref={taskInputRef}
                        placeholder="예: 초등학생에게 첨성대를 쉽게 설명해 주세요."
                        rows={4}
                        required
                        value={draft.task}
                        onChange={handleChange}
                    />
                </div>
                <div className="pl-field">
                    <label htmlFor="prompt-role">AI의 역할</label>
                    <input
                        id="prompt-role"
                        name="role"
                        placeholder="예: 박물관 해설사"
                        required
                        value={draft.role}
                        onChange={handleChange}
                        list="prompt-role-examples"
                    />
                    <datalist id="prompt-role-examples">
                        <option value="박물관 해설사" />
                        <option value="프로그래밍 선생님" />
                        <option value="글쓰기 코치" />
                    </datalist>
                </div>
                <div className="pl-field">
                    <label htmlFor="prompt-format">답변 형식</label>
                    <input
                        id="prompt-format"
                        name="format"
                        placeholder="예: 짧은 문장 세 개"
                        required
                        value={draft.format}
                        onChange={handleChange}
                        list="prompt-format-examples"
                    />
                    <datalist id="prompt-format-examples">
                        <option value="짧은 문장 세 개" />
                        <option value="번호가 있는 목록" />
                        <option value="Markdown 표" />
                        <option value="JSON 형식 데이터 구조" />
                    </datalist>
                </div>
                {children}
            </form>
        </Panel>
    );
}

function BuilderResult({ text, missingFields, onOpenTokens }) {
    const canSave = missingFields.length === 0;

    return (
        <PromptPreview title="프롬프트 미리보기" text={text} emptyText="하고 싶은 일을 적으면 AI에게 보낼 문장을 여기서 확인할 수 있어요.">
            <p className="pl-preview-status" role="status">
                {canSave ? '' : `저장하려면 ${missingFields.map(({ label }) => label).join(', ')} 항목을 채워 주세요.`}
            </p>
            <CopyPromptButton key={text} text={text} disabled={!canSave} />
            <TokenCalculatorButton text={text} onOpenTokens={onOpenTokens} disabled={!canSave} />
            <button
                type="submit"
                form="prompt-builder"
                className="pl-button pl-primary"
                disabled={!canSave}
            >
                저장하고 보관함 보기 <span aria-hidden="true">→</span>
            </button>
        </PromptPreview>
    );
}

function BuilderPage({ draft, gemini, onDraftChange, onApplyDraft, onSave, onOpenTokens }) {
    const taskInput = useRef(null);
    const comparison = useRef(null);
    const trimmedDraft = { role: draft.role.trim(), task: draft.task.trim(), format: draft.format.trim() };
    const missingFields = draftFields.filter(({ key }) => !trimmedDraft[key]);
    const promptText = missingFields.length < draftFields.length ? formatPrompt(trimmedDraft) : '';
    const { request, generate, reset } = gemini;
    const suggestion = request.status === 'ready' ? request.suggestion : null;
    const changedFields = suggestion
        ? draftFields.filter(({ key }) => trimmedDraft[key] !== suggestion.draft[key]).map(({ label }) => label)
        : [];

    function handleDraftChange(field, value) {
        if (request.status !== 'idle') reset();
        onDraftChange(field, value);
    }

    function returnToDraft() {
        reset();
        taskInput.current?.focus();
    }

    function applySuggestion(nextDraft) {
        onApplyDraft(nextDraft);
        returnToDraft();
    }

    function showComparison() {
        comparison.current?.scrollIntoView({ block: 'start' });
        comparison.current?.focus({ preventScroll: true });
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (missingFields.length === 0) {
            onSave(trimmedDraft);
        }
    }

    return (
        <>
            <div className="pl-page-heading">
                <h1>프롬프트 만들기</h1>
                <p>세 항목을 직접 채우거나 하고 싶은 일만 적고 Gemini의 추천을 받아 보세요.</p>
                <p>저장하면 ‘하고 싶은 일’만 Gemini에 보내 분야를 자동으로 분류해요. 보관함에서 분야를 바꿀 수 있어요.</p>
            </div>
            <div className="pl-workspace-grid pl-builder-workspace" data-comparing={suggestion ? true : undefined}>
                <BuilderForm draft={draft} taskInputRef={taskInput} onDraftChange={handleDraftChange} onSubmit={handleSubmit}>
                    <details className="pl-builder-checklist">
                        <summary>작성 도움말</summary>
                        <dl>
                            {draftFields.map(({ key, label, tip }) => (
                                <div key={key}><dt>{label}</dt><dd>{tip}</dd></div>
                            ))}
                        </dl>
                    </details>
                    <GeminiAction
                        request={request}
                        canGenerate={Boolean(trimmedDraft.task)}
                        onGenerate={() => generate(draft)}
                        onShowComparison={showComparison}
                    />
                </BuilderForm>
                <div className="pl-builder-result">
                    {suggestion ? (
                        <GeminiResult
                            comparisonRef={comparison}
                            originalText={promptText}
                            suggestion={suggestion}
                            changedFields={changedFields}
                            onApplyDraft={applySuggestion}
                            onSave={onSave}
                            onOpenTokens={onOpenTokens}
                            onDismiss={returnToDraft}
                        />
                    ) : (
                        <BuilderResult text={promptText} missingFields={missingFields} onOpenTokens={onOpenTokens} />
                    )}
                </div>
            </div>
        </>
    );
}

export default BuilderPage;

import React from 'react';
import { CopyPromptButton, Panel, PromptPreview, TokenCalculatorButton } from './shared';
import formatPrompt from './formatPrompt';
import { GeminiAction, GeminiResult } from './GeminiComposer';

const draftFields = [
    { key: 'role', label: '역할', tip: '어떤 관점에서 설명하면 좋을까요? 예를 들어 박물관 해설사로 지정해 보세요.' },
    { key: 'task', label: '수행할 작업', tip: '무엇을 누구에게 설명할지 적어 보세요. 대상과 상황을 넣으면 요청이 더 구체적이에요.' },
    { key: 'format', label: '출력 형식', tip: '표, 목록, 세 문장처럼 답변의 구조나 분량을 정해 보세요.' },
];

function BuilderForm({ draft, onDraftChange, onSubmit, children }) {
    function handleChange(event) {
        onDraftChange(event.target.name, event.target.value);
    }

    return (
        <Panel title="프롬프트 입력">
            <form id="prompt-builder" className="pl-form" onSubmit={onSubmit}>
                <div className="pl-field">
                    <label htmlFor="prompt-role">역할</label>
                    <input
                        id="prompt-role"
                        name="role"
                        placeholder="예시 · 박물관 해설사"
                        required
                        value={draft.role}
                        onChange={handleChange}
                        list="prompt-role-examples"
                    />
                    <datalist id="prompt-role-examples">
                        <option value="10년 경력의 시니어 풀스택 개발자" />
                        <option value="성장 지향적인 그로스 마케팅 전문가" />
                        <option value="사용자 친화적인 UX 전문 테크 라이터" />
                    </datalist>
                </div>
                <div className="pl-field">
                    <label htmlFor="prompt-task">수행할 작업</label>
                    <textarea
                        id="prompt-task"
                        name="task"
                        placeholder="예시 · 초등학생에게 첨성대가 무엇인지 설명해 주세요."
                        rows={4}
                        required
                        value={draft.task}
                        onChange={handleChange}
                    />
                </div>
                <div className="pl-field">
                    <label htmlFor="prompt-format">출력 형식</label>
                    <input
                        id="prompt-format"
                        name="format"
                        placeholder="예시 · 핵심 내용을 세 문장으로 정리"
                        required
                        value={draft.format}
                        onChange={handleChange}
                        list="prompt-format-examples"
                    />
                    <datalist id="prompt-format-examples">
                        <option value="JSON 형식 데이터 구조" />
                        <option value="Markdown 표" />
                        <option value="가독성 높은 목록" />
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
        <PromptPreview title="미리보기" text={text} emptyText="입력한 내용이 여기에 바로 표시돼요.">
            <p className="pl-preview-status" role="status">
                {canSave ? '' : `저장하려면 다음 항목을 채워 주세요. ${missingFields.map(({ label }) => label).join(', ')}`}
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
    const trimmedDraft = { role: draft.role.trim(), task: draft.task.trim(), format: draft.format.trim() };
    const missingFields = draftFields.filter(({ key }) => !trimmedDraft[key]);
    const promptText = missingFields.length < draftFields.length ? formatPrompt(trimmedDraft) : '';
    const { request, generate, reset } = gemini;

    function handleDraftChange(field, value) {
        if (request.status !== 'idle') reset();
        onDraftChange(field, value);
    }

    function applySuggestion(nextDraft) {
        onApplyDraft(nextDraft);
        reset();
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
                <h1>프롬프트 빌더</h1>
                <p>하고 싶은 일을 적고, 미리보기에서 프롬프트를 확인하세요.</p>
            </div>
            <div className="pl-workspace-grid pl-builder-workspace">
                <BuilderForm draft={draft} onDraftChange={handleDraftChange} onSubmit={handleSubmit}>
                    <details className="pl-builder-checklist">
                        <summary>작성 도움말</summary>
                        <dl>
                            {draftFields.map(({ key, label, tip }) => (
                                <div key={key}><dt>{label}</dt><dd>{tip}</dd></div>
                            ))}
                        </dl>
                    </details>
                    <GeminiAction request={request} canGenerate={Boolean(trimmedDraft.task)} onGenerate={() => generate(draft)} />
                </BuilderForm>
                <div className="pl-builder-result">
                    {request.status === 'ready' ? (
                        <GeminiResult
                            suggestion={request.suggestion}
                            onApplyDraft={applySuggestion}
                            onSave={onSave}
                            onOpenTokens={onOpenTokens}
                            onDismiss={reset}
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

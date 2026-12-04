import React, { useEffect, useRef, useState } from 'react';
import { CopyPromptButton, Panel, PromptPreview, WritingTips } from './shared';
import formatPrompt from './formatPrompt';
import requestGeminiSuggestion, { requestDuelAnswer } from './geminiClient';
import duelModels from './duelModels.json';

const terminalReplies = [
    { words: ['안녕', '하이'], text: '안녕하세요! Prompt Lab에 오신 것을 환영합니다.' },
    { words: ['추천', '예시'], text: '예시를 하나 들어볼까요? “당신은 박물관 해설사입니다. 어린이에게 첨성대를 세 문장으로 설명해 주세요.”' },
    { words: ['이름', '누구'], text: '저는 프롬프트 실습을 안내하는 가상 조수입니다.' },
    { words: ['고마워', '감사', '최고'], text: '도움이 되었군요. 다른 역할이나 출력 형식으로도 실험해 보세요!' },
    { words: ['오류', '버그'], text: '오류를 질문할 때는 기대한 결과와 실제 오류 메시지를 함께 적어 보세요.' },
    { words: ['날씨'], text: '오늘의 코딩 날씨는 맑음! 실제 날씨는 날씨 서비스에서 확인해 주세요.' },
    { words: ['바보', '멍청'], text: '답변에서 바꾸고 싶은 부분을 구체적이고 정중하게 알려 주세요.' },
];

function getTerminalReply(command) {
    const normalized = command.replace(/[.!?。？！]+$/g, '');
    return terminalReplies.find(({ words }) => words.includes(normalized))?.text;
}

function TypingText({ text, speed }) {
    const [length, setLength] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0
    );

    useEffect(() => {
        if (length >= text.length) {
            return;
        }

        const timer = window.setTimeout(() => setLength((previous) => previous + 1), length === 0 ? 300 : speed);
        return () => window.clearTimeout(timer);
    }, [length, speed, text.length]);

    return (
        <p className="pl-simulation-text">
            <span className="pl-sr-only">{text}</span>
            <span aria-hidden="true">{length === 0 ? '응답 준비 중…' : text.slice(0, length)}</span>
        </p>
    );
}

function SimulationForm({ label, id, value, onChange, onSubmit, placeholder, action, disabled = false, children }) {
    const canSubmit = !disabled && Boolean(value.trim());
    const shortcutId = id + '-shortcut';

    function submitWithShortcut(event) {
        if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey) || event.nativeEvent.isComposing) return;
        event.preventDefault();
        if (!event.repeat && canSubmit) event.currentTarget.form?.requestSubmit();
    }

    return (
        <form className="pl-form" onSubmit={onSubmit}>
            <div className="pl-field">
                <label htmlFor={id}>{label}</label>
                <textarea
                    id={id}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    onKeyDown={submitWithShortcut}
                    placeholder={placeholder}
                    autoComplete="off"
                    rows={3}
                    maxLength={3_000}
                    aria-describedby={shortcutId}
                />
            </div>
            {children}
            <div className="pl-form-actions">
                <button type="submit" className="pl-button pl-primary" disabled={!canSubmit}>{action}</button>
            </div>
            <p className="pl-note pl-form-shortcut" id={shortcutId}>Ctrl + Enter로 보낼 수 있어요.</p>
        </form>
    );
}

function TerminalReview({ suggestion, onUseDraft }) {
    const text = formatPrompt(suggestion.draft);

    return (
        <div className="pl-terminal-review">
            <PromptPreview
                title="개선한 프롬프트"
                text={text}
                notes={<WritingTips title="보완할 점" tips={suggestion.tips} />}
            >
                <CopyPromptButton text={text} />
                <button type="button" className="pl-button pl-primary" onClick={() => onUseDraft(suggestion.draft)}>
                    개선안을 작성 화면에 넣기
                </button>
            </PromptPreview>
        </div>
    );
}

export function TerminalPage({ onUseDraft }) {
    const [command, setCommand] = useState('');
    const [history, setHistory] = useState([]);
    const pending = useRef(null);
    const reviewing = history[0]?.status === 'loading';

    useEffect(() => () => pending.current?.abort(), []);

    async function sendCommand(event) {
        event.preventDefault();
        const input = command.trim();
        if (!input || pending.current) return;

        const id = crypto.randomUUID();
        const reply = getTerminalReply(input);
        if (reply) {
            setHistory((previous) => [{ id, input, reply }, ...previous]);
            setCommand('');
            return;
        }

        const controller = new AbortController();
        pending.current = controller;
        setHistory((previous) => [{ id, input, status: 'loading' }, ...previous]);
        setCommand('');

        function updateEntry(result) {
            setHistory((previous) => previous.map((entry) => entry.id === id ? { ...entry, ...result } : entry));
        }

        try {
            const suggestion = await requestGeminiSuggestion(
                { role: '', task: input, format: '' },
                { signal: controller.signal, review: true },
            );
            if (!controller.signal.aborted) {
                updateEntry({ status: 'ready', suggestion });
            }
        } catch (error) {
            if (!controller.signal.aborted) {
                updateEntry({ status: 'error', error: error.message });
                setCommand((next) => next || input);
            }
        } finally {
            if (pending.current === controller) pending.current = null;
        }
    }

    return (
        <>
            <div className="pl-page-heading">
                <h1>프롬프트 검토</h1>
                <p>AI에게 보내려는 문장을 적어 보세요. Gemini가 어떤 정보를 더하면 좋을지 알려 주고 나아진 문장을 제안해요.</p>
            </div>
            <div className="pl-terminal-window">
                <div className="pl-terminal-bar">
                    <span className="pl-terminal-dots" aria-hidden="true"><i /><i /><i /></span>
                    <h2>프롬프트 검토창</h2>
                </div>
                <div className="pl-terminal-content">
                    <SimulationForm
                        label="검토할 문장"
                        id="terminal-command"
                        value={command}
                        onChange={setCommand}
                        onSubmit={sendCommand}
                        placeholder="예: C언어 공부를 도와줘"
                        action={reviewing ? '검토 중…' : '검토하기'}
                        disabled={reviewing}
                    />
                    <p className="pl-note">‘예시’를 입력하고 검토하기를 누르면 작성 예시를 볼 수 있어요.</p>
                    {history.length > 0 && (
                        <ol className="pl-terminal-history" aria-label="검토 기록">
                            {history.map((entry) => (
                                <li key={entry.id}>
                                    <p className="pl-terminal-command"><span aria-hidden="true">$ </span>{entry.input}</p>
                                    {entry.reply && <TypingText text={entry.reply} speed={16} />}
                                    {entry.status === 'loading' && <p role="status">프롬프트를 검토하는 중…</p>}
                                    {entry.status === 'error' && <p role="alert">{entry.error}</p>}
                                    {entry.suggestion && (
                                        <TerminalReview suggestion={entry.suggestion} onUseDraft={onUseDraft} />
                                    )}
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            </div>
        </>
    );
}


const duelExamples = [
    { label: 'React의 장단점', question: 'React를 처음 배우는 학생에게 장점과 어려운 점을 각각 두 가지씩 설명해 줘.' },
    { label: 'C언어 학습 계획', question: 'C언어를 처음 배우는 대학생이 1주일 동안 따라 할 학습 계획을 만들어 줘. 매일 연습 문제를 하나씩 넣어 줘.' },
];

function DuelAnswer({ name, answer, started, onRetry }) {
    return (
        <Panel title={name}>
            {!started && <p className="pl-preview-empty">질문을 보내면 여기에 답변이 표시돼요.</p>}
            {started && !answer && <p className="pl-preview-empty" role="status">{name} 답변을 기다리는 중…</p>}
            {answer?.error && <p className="pl-preview-empty" role="alert">{answer.error}</p>}
            {answer?.retryable && (
                <div className="pl-prompt-actions">
                    <button type="button" className="pl-button pl-secondary" onClick={onRetry} aria-label={name + ' 다시 시도'}>
                        다시 시도
                    </button>
                </div>
            )}
            {answer?.text && (
                <>
                    <pre className="pl-prompt-text">{answer.text}</pre>
                    {answer.truncated && <p className="pl-duel-notice">출력 한도에 도달해 답변의 일부만 표시됐어요.</p>}
                    <div className="pl-prompt-actions">
                        <CopyPromptButton text={answer.text} copiedMessage="답변을 복사했어요." />
                    </div>
                </>
            )}
        </Panel>
    );
}

export function DuelPage() {
    const [prompt, setPrompt] = useState('');
    const [round, setRound] = useState(null);
    const pending = useRef(new Map());
    const comparing = round !== null && duelModels.some(({ id }) => !round.answers[id]);

    useEffect(() => {
        const requests = pending.current;
        return () => requests.forEach((controller) => controller.abort());
    }, []);

    async function loadAnswer(question, id, retry = false) {
        if (pending.current.has(id)) return;
        const controller = new AbortController();
        pending.current.set(id, controller);

        function updateAnswer(answer) {
            setRound((previous) => ({
                ...previous,
                answers: { ...previous.answers, [id]: answer },
            }));
        }

        try {
            if (retry) updateAnswer(null);
            const answer = await requestDuelAnswer(question, id, controller.signal);
            if (!controller.signal.aborted) updateAnswer(answer);
        } catch (error) {
            if (!controller.signal.aborted) {
                updateAnswer({ error: error.message, retryable: error.retryable });
            }
        } finally {
            pending.current.delete(id);
        }
    }

    function startDuel(event) {
        event.preventDefault();
        const question = prompt.trim();
        if (!question || pending.current.size) return;

        setRound({ question, answers: {} });
        duelModels.forEach(({ id }) => loadAnswer(question, id));
    }

    return (
        <>
            <div className="pl-page-heading">
                <h1>AI 답변 비교</h1>
                <p>같은 질문을 두 Gemini 모델에 보내고 어떤 답변이 내 요청에 더 잘 맞는지 비교해 보세요.</p>
            </div>
            <div className="pl-duel-window">
                <div className="pl-duel-controls">
                    <SimulationForm
                        label="두 모델에 보낼 질문"
                        id="duel-prompt"
                        value={prompt}
                        onChange={setPrompt}
                        onSubmit={startDuel}
                        placeholder="예: React의 장단점을 알려 줘"
                        action={comparing ? '답변 기다리는 중…' : '두 모델에 질문 보내기'}
                        disabled={comparing}
                    >
                        <div>
                            <p className="pl-note pl-duel-example-label" id="duel-examples">예시를 누르면 질문 칸이 채워져요.</p>
                            <div className="pl-card-actions pl-duel-examples" aria-labelledby="duel-examples" role="group">
                                {duelExamples.map(({ label, question }) => (
                                    <button
                                        key={label}
                                        type="button"
                                        className="pl-button pl-secondary"
                                        onClick={() => setPrompt(question)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </SimulationForm>
                </div>
                {round && (
                    <div className="pl-duel-question">
                        <strong>보낸 질문</strong>
                        <p>{round.question}</p>
                    </div>
                )}
                <div className="pl-workspace-grid pl-duel-grid">
                    {duelModels.map(({ id, name }) => (
                        <DuelAnswer
                            key={id}
                            name={name}
                            answer={round?.answers[id]}
                            started={Boolean(round)}
                            onRetry={() => loadAnswer(round.question, id, true)}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}

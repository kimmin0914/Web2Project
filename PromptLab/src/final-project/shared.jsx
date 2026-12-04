import React, { useState } from 'react';

export function Panel(props) {
    return (
        <section className="pl-panel">
            <h2>{props.title}</h2>
            {props.children}
        </section>
    );
}

export function CopyPromptButton({ text, disabled = false, copiedMessage = '프롬프트를 복사했어요.' }) {
    const [copyStatus, setCopyStatus] = useState(null);
    const copied = copyStatus === 'copied';

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopyStatus('copied');
        } catch {
            setCopyStatus('failed');
        }
    }

    return (
        <>
            <button
                type="button"
                className="pl-button pl-secondary"
                data-copied={copied || undefined}
                onClick={handleCopy}
                disabled={disabled}
            >
                복사
            </button>
            <span className="pl-copy-feedback" role="status">
                {copied && copiedMessage}
                {copyStatus === 'failed' && '자동 복사가 안 됐어요. 본문을 선택해 직접 복사해 주세요.'}
            </span>
        </>
    );
}

export function TokenCalculatorButton({ text, onOpenTokens, disabled = false }) {
    return (
        <button type="button" className="pl-button pl-secondary" onClick={() => onOpenTokens(text)} disabled={disabled}>
            토큰 수 보기
        </button>
    );
}

export function DisclosureButton({ expanded, controls, onToggle, disabled = false, children }) {
    return (
        <button
            type="button"
            className="pl-button pl-secondary"
            aria-expanded={expanded}
            aria-controls={controls}
            onClick={onToggle}
            disabled={disabled}
        >
            {children ?? (expanded ? '전체 접기' : '전체 펼치기')}
        </button>
    );
}

export function WritingTips({ title, tips }) {
    return (
        <div className="pl-writing-tips">
            <h3>{title}</h3>
            <ul>
                {tips.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
        </div>
    );
}

export function PromptPreview({ title, tag, text, emptyText, notes, children }) {
    return (
        <Panel title={title}>
            {tag && <p className="pl-prompt-tag">{tag}</p>}
            {text ? <pre className="pl-prompt-text">{text}</pre> : <p className="pl-preview-empty">{emptyText}</p>}
            {notes}
            {children && <div className="pl-prompt-actions">{children}</div>}
        </Panel>
    );
}

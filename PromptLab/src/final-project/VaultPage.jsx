import React, { useRef, useState } from 'react';
import { CopyPromptButton, PromptPreview, TokenCalculatorButton } from './shared';
import formatPrompt from './formatPrompt';
import promptCategories from './promptCategories.json';

function CategoryOptions() {
    return (
        <>
            <option value="">미분류</option>
            {promptCategories.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </>
    );
}

function SavedPrompt({ prompt, classification, onClassify, onCategoryChange, onDelete, onEditCopy, onOpenTokens }) {
    const { id, draft } = prompt;
    const category = prompt.category ?? '';
    const categoryLabel = promptCategories.find((item) => item.id === category)?.label ?? '미분류';
    const text = formatPrompt(draft);
    const loading = classification?.status === 'loading';
    const classifyButton = classification?.retryable ? '분류 다시 시도' : 'AI로 분류';

    return (
        <PromptPreview title={draft.role} tag={categoryLabel} text={text} notes={(
            <div className="pl-classification">
                <div className="pl-classification-controls">
                    <div className="pl-field">
                        <label htmlFor={`prompt-category-${id}`}>분야 바꾸기</label>
                        <select id={`prompt-category-${id}`} value={category} onChange={(event) => onCategoryChange(id, event.target.value)}>
                            <CategoryOptions />
                        </select>
                    </div>
                    <button type="button" className="pl-button pl-secondary" onClick={() => onClassify(prompt)} disabled={loading}>
                        {loading ? '분류하는 중…' : classifyButton}
                    </button>
                </div>
                <span className="pl-sr-only" role="status">{loading ? 'Gemini가 분야를 확인하는 중이에요.' : categoryLabel}</span>
                {classification?.status === 'error' && <p className="pl-classification-error" role="alert">{classification.message}</p>}
            </div>
        )}>
            <button type="button" className="pl-button pl-secondary" onClick={() => onEditCopy(draft)}>
                복사해 수정하기
            </button>
            <CopyPromptButton text={text} />
            <TokenCalculatorButton text={text} onOpenTokens={onOpenTokens} />
            <button
                type="button"
                className="pl-button pl-delete"
                aria-label={`${draft.role} 프롬프트 삭제`}
                onClick={() => onDelete(id)}
            >
                삭제
            </button>
        </PromptPreview>
    );
}

function VaultPage({ prompts, classifications, storageError, onClassify, onCategoryChange, onDelete, onClear, onOpenBuilder, onEditCopy, onOpenTokens }) {
    const [filter, setFilter] = useState('all');
    const [feedback, setFeedback] = useState('');
    const filterInput = useRef(null);
    const orderedPrompts = [...prompts].sort((first, second) => first.id - second.id);
    const matchesFilter = (prompt) => filter === 'all' || (prompt.category ?? '') === filter;
    const visibleCount = prompts.filter(matchesFilter).length;

    function changeCategory(id, category) {
        onCategoryChange(id, category);
        const label = promptCategories.find((item) => item.id === category)?.label;
        setFeedback(label ? `‘${label}’ 태그로 분류했어요.` : '미분류로 변경했어요.');

        if (filter !== 'all' && filter !== category && document.activeElement?.closest('[data-vault-id]')?.dataset.vaultId === String(id)) {
            filterInput.current?.focus();
        }
    }

    return (
        <div className="pl-vault">
            <div className="pl-page-heading">
                <h1>보관함</h1>
                <p>저장한 프롬프트를 분야별로 찾아보고, 복사해 수정할 수 있어요. 저장 내용은 현재 브라우저에 남아요.</p>
            </div>
            {storageError && (
                <p className="pl-vault-storage-error" role="alert">
                    브라우저에 보관함을 저장할 수 없어요. 새로고침하기 전에 필요한 프롬프트를 복사해 주세요.
                </p>
            )}

            {prompts.length > 0 ? (
                <>
                    <div className="pl-vault-toolbar">
                        <p className="pl-count" role="status">저장한 프롬프트 {prompts.length}개</p>
                        <div className="pl-card-actions">
                            <button type="button" className="pl-button pl-secondary" onClick={onOpenBuilder}>
                                프롬프트 작성 화면 열기
                            </button>
                            <button type="button" className="pl-button pl-delete" onClick={onClear}>
                                모두 삭제
                            </button>
                        </div>
                    </div>
                    <div className="pl-vault-filter">
                        <div className="pl-field">
                            <label htmlFor="vault-category-filter">분야로 보기</label>
                            <select id="vault-category-filter" ref={filterInput} value={filter} onChange={(event) => setFilter(event.target.value)}>
                                <option value="all">전체 분야</option>
                                <CategoryOptions />
                            </select>
                        </div>
                        <p className="pl-note">저장하면 Gemini가 붙인 분야를 카드에서 바꿀 수 있어요.</p>
                    </div>
                    <p className="pl-vault-feedback" role="status">{feedback}</p>
                    {filter !== 'all' && <p className="pl-count" role="status">이 분야 {visibleCount}개</p>}
                    {visibleCount === 0 && (
                        <div className="pl-empty">
                            <h2>이 분야에 저장된 프롬프트가 없어요</h2>
                            <button type="button" className="pl-button pl-secondary" onClick={() => setFilter('all')}>전체 분야 보기</button>
                        </div>
                    )}
                    <div className="pl-vault-grid">
                        {orderedPrompts.map((prompt) => (
                            <div key={prompt.id} hidden={!matchesFilter(prompt)} data-vault-id={prompt.id}>
                                <SavedPrompt
                                    prompt={prompt}
                                    classification={classifications[prompt.id]}
                                    onClassify={onClassify}
                                    onCategoryChange={changeCategory}
                                    onDelete={onDelete}
                                    onEditCopy={onEditCopy}
                                    onOpenTokens={onOpenTokens}
                                />
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="pl-empty">
                    <h2>아직 저장된 프롬프트가 없어요</h2>
                    <p>프롬프트를 만든 뒤 ‘저장하고 보관함 보기’를 누르면 여기에 나타나요.</p>
                    <button type="button" className="pl-button pl-primary" onClick={onOpenBuilder}>
                        프롬프트 만들기 <span aria-hidden="true">→</span>
                    </button>
                </div>
            )}
        </div>
    );
}

export default VaultPage;

import React from 'react';
import { CopyPromptButton, PromptPreview, TokenCalculatorButton } from './shared';
import formatPrompt from './formatPrompt';

function SavedPrompt({ prompt, onDelete, onEditCopy, onOpenTokens }) {
    const { id, draft } = prompt;
    const text = formatPrompt(draft);

    return (
        <PromptPreview title={draft.role} text={text}>
            <button type="button" className="pl-button pl-secondary" onClick={() => onEditCopy(draft)}>
                사본 편집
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

function VaultPage({ prompts, onDelete, onClear, onOpenBuilder, onEditCopy, onOpenTokens }) {
    return (
        <div className="pl-centered-tool">
            <div className="pl-page-heading">
                <h1>보관함</h1>
                <p>사본을 편집해 새 버전으로 저장할 수 있어요. 새로고침하면 목록이 초기화됩니다.</p>
            </div>

            {prompts.length > 0 ? (
                <>
                    <div className="pl-vault-toolbar">
                        <p className="pl-count" role="status">저장한 프롬프트 {prompts.length}개</p>
                        <div className="pl-card-actions">
                            <button type="button" className="pl-button pl-secondary" onClick={onOpenBuilder}>
                                새 프롬프트 만들기
                            </button>
                            <button type="button" className="pl-button pl-delete" onClick={onClear}>
                                모두 삭제
                            </button>
                        </div>
                    </div>
                    <div className="pl-vault-grid">
                        {prompts.map((prompt) => (
                            <SavedPrompt
                                key={prompt.id}
                                prompt={prompt}
                                onDelete={onDelete}
                                onEditCopy={onEditCopy}
                                onOpenTokens={onOpenTokens}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <div className="pl-empty">
                    <h2>아직 저장된 프롬프트가 없어요</h2>
                    <p>빌더에서 역할, 작업, 출력 형식을 입력하고 첫 프롬프트를 저장해 보세요.</p>
                    <button type="button" className="pl-button pl-primary" onClick={onOpenBuilder}>
                        빌더로 이동 <span aria-hidden="true">→</span>
                    </button>
                </div>
            )}
        </div>
    );
}

export default VaultPage;
